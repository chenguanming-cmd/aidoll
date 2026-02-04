import sqlite3InitModule from '@sqlite.org/sqlite-wasm';
import { TelemetryReporter } from '@/U7_utils/TelemetryReporter';

const sqliteWasmUrl = new URL('../../../static/sqlite/sqlite3.wasm', import.meta.url).href;
const sqliteSchemaUrl = new URL('../../../static/sqlite/schema.sql', import.meta.url).href;

type FidField = { table: string; column: string };

const isSafeIdent = (v: string): boolean => /^[A-Za-z_][A-Za-z0-9_]*$/.test(v);

const parseSqlComponentToTable = (component: string): string | null => {
    const c = String(component ?? '');
    if (!c.startsWith('SQL.')) return null;
    const t = c.slice(4);
    if (!isSafeIdent(t)) return null;
    return t;
};

const FID_FIELDS_FALLBACK: Record<string, FidField> = {
    FID_SQL_STORY_CMD_001: { table: 'story_cmd_history', column: 'cmd_id' },
    FID_SQL_STORY_CMD_002: { table: 'story_cmd_history', column: 'domain' },
    FID_SQL_STORY_CMD_003: { table: 'story_cmd_history', column: 'cmd_type' },
    FID_SQL_STORY_CMD_004: { table: 'story_cmd_history', column: 'trace_id' },
    FID_SQL_STORY_CMD_005: { table: 'story_cmd_history', column: 'session_id' },
    FID_SQL_STORY_CMD_006: { table: 'story_cmd_history', column: 'payload_json' },
    FID_SQL_STORY_CMD_007: { table: 'story_cmd_history', column: 'status' },
    FID_SQL_STORY_CMD_008: { table: 'story_cmd_history', column: 'wasm_result_json' },
    FID_SQL_STORY_CMD_009: { table: 'story_cmd_history', column: 'error_text' },
    FID_SQL_STORY_CMD_010: { table: 'story_cmd_history', column: 'effect_applied' },
    FID_SQL_STORY_CMD_011: { table: 'story_cmd_history', column: 'created_at' },
    FID_SQL_STORY_CMD_012: { table: 'story_cmd_history', column: 'updated_at' },

    FID_SQL_STORY_STATE_001: { table: 'story_state', column: 'session_id' },
    FID_SQL_STORY_STATE_002: { table: 'story_state', column: 'current_script' },
    FID_SQL_STORY_STATE_003: { table: 'story_state', column: 'fsm_state' },
    FID_SQL_STORY_STATE_004: { table: 'story_state', column: 'player_attr' },
    FID_SQL_STORY_STATE_005: { table: 'story_state', column: 'player_gold' },
    FID_SQL_STORY_STATE_006: { table: 'story_state', column: 'last_cmd_id' },
    FID_SQL_STORY_STATE_007: { table: 'story_state', column: 'updated_at' },
};

export class SqliteAdapter {
    private static instance: SqliteAdapter;
    private db: any = null;
    private isInitialized = false;
    private initPromise: Promise<void> | null = null;
    private ensuredPaySchema = false;
    private ensuredStrategySchema = false;
    private ensuredRhythmSchema = false;
    private ensuredFieldRegistrySchema = false;
    private txDepth = 0;
    private fidCacheLoaded = false;
    private fidToField = new Map<string, FidField>();
    private fidViewWriteChecked = false;

    private constructor() { }

    static getInstance(): SqliteAdapter {
        const g = globalThis as any;
        if (g.__AIDOLL_SQLITE_ADAPTER__ && g.__AIDOLL_SQLITE_ADAPTER__ instanceof SqliteAdapter) {
            return g.__AIDOLL_SQLITE_ADAPTER__ as SqliteAdapter;
        }
        if (!this.instance) this.instance = new SqliteAdapter();
        g.__AIDOLL_SQLITE_ADAPTER__ = this.instance;
        return this.instance;
    }

    async init(): Promise<void> {
        if (this.isInitialized) return;
        if (this.initPromise) return this.initPromise;

        this.initPromise = (async () => {
            try {
                const wasmUrl = sqliteWasmUrl;
                const initOnce = async () => {
                    (globalThis as any).sqlite3InitModuleState = { wasmFilename: wasmUrl, debugModule: () => { } };
                    // Force disable instantiateStreaming in App-Plus environment to avoid MIME type issues
                    const originalStreaming = (WebAssembly as any).instantiateStreaming;
                    if (typeof window !== 'undefined' && (window as any).plus) {
                        (WebAssembly as any).instantiateStreaming = undefined;
                    }
                    try {
                        return await sqlite3InitModule();
                    } finally {
                        if (typeof window !== 'undefined' && (window as any).plus) {
                            (WebAssembly as any).instantiateStreaming = originalStreaming;
                        }
                    }
                };
                let sqlite3: any;
                try {
                    sqlite3 = await initOnce();
                } catch (e: any) {
                    const msg = e?.message ? String(e.message) : String(e);
                    if (msg.includes('Incorrect response MIME type') || msg.includes('instantiateStreaming') || msg.includes('can not use with devtools')) {
                        const original = (WebAssembly as any).instantiateStreaming;
                        try {
                            (WebAssembly as any).instantiateStreaming = undefined;
                            sqlite3 = await initOnce();
                        } finally {
                            (WebAssembly as any).instantiateStreaming = original;
                        }
                    } else {
                        throw e;
                    }
                }
                const tryOpenOpfs = async (): Promise<any | null> => {
                    if (typeof window === 'undefined') return null;
                    const nav: any = (globalThis as any).navigator;
                    if (!nav?.storage?.getDirectory) return null;
                    try {
                        await nav.storage.getDirectory();
                    } catch {
                        return null;
                    }
                    try {
                        return new sqlite3.oo1.DB('file:aidoll.db?vfs=opfs', 'ct');
                    } catch {
                        return null;
                    }
                };

                const opfsDb = await tryOpenOpfs();
                this.db = opfsDb ?? new sqlite3.oo1.DB(':memory:', 'ct');
                await this.executeSchema();
                this.ensureStoryCmdAppliedColumn();
                this.ensureFieldRegistrySchemaAndSeed();
                this.ensureChatSchemaAndSeed();
                this.ensurePaySchema();
                this.ensureStrategySchemaAndSeed();
                this.ensureRhythmSchemaAndSeed();
                this.selfCheckFidViewsWritable();
                this.isInitialized = true;
            } finally {
                this.initPromise = null;
            }
        })();

        return this.initPromise;
    }

    private ensureFidCacheLoaded(): void {
        if (!this.db) return;
        if (this.fidCacheLoaded) return;
        try {
            const rows = this.db.selectObjects('SELECT fid, component, field_name FROM field_registry') as any[];
            this.fidToField.clear();
            for (const r of rows || []) {
                const fid = String(r?.fid ?? '').trim();
                const component = String(r?.component ?? '').trim();
                const fieldName = String(r?.field_name ?? '').trim();
                if (!fid) continue;
                const table = parseSqlComponentToTable(component);
                if (!table) continue;
                if (!isSafeIdent(fieldName)) continue;
                this.fidToField.set(fid, { table, column: fieldName });
            }
            this.fidCacheLoaded = true;
        } catch {
            this.fidCacheLoaded = false;
        }
    }

    private fieldByFid(fid: string): FidField {
        const key = String(fid ?? '').trim();
        if (!key) throw new Error('Empty FID');
        this.ensureFidCacheLoaded();
        const found = this.fidToField.get(key);
        if (found) return found;
        const fallback = (FID_FIELDS_FALLBACK as any)[key] as FidField | undefined;
        if (fallback) return fallback;
        throw new Error(`Unknown FID: ${key}`);
    }

    private tableByFid(fid: string): string {
        const t = this.fieldByFid(fid).table;
        if (!isSafeIdent(t)) throw new Error(`Unsafe table ident: ${t}`);
        return t;
    }

    private columnByFid(fid: string): string {
        const c = this.fieldByFid(fid).column;
        if (!isSafeIdent(c)) throw new Error(`Unsafe column ident: ${c}`);
        return c;
    }

    private async executeSchema(): Promise<void> {
        try {
            const res = await fetch(sqliteSchemaUrl, { cache: 'no-cache' });
            if (!res.ok) throw new Error(`Failed to fetch schema.sql: ${res.status}`);
            const sqlText = await res.text();
            this.db.exec(sqlText);
        } catch (e) {
            const schema = `
        CREATE TABLE IF NOT EXISTS ax8_registry (field_id TEXT PRIMARY KEY, field_name TEXT, axis_role TEXT);
        CREATE TABLE IF NOT EXISTS logic_matrix (source_ax TEXT, target_ax TEXT, relation_type TEXT, weight REAL, PRIMARY KEY (source_ax, target_ax));
        CREATE TABLE IF NOT EXISTS branch_routing_rules (rule_id TEXT PRIMARY KEY, input_beat_id TEXT, input_choice_code TEXT, target_script_id TEXT, target_pack_id TEXT, priority INTEGER, is_active INTEGER);
        CREATE TABLE IF NOT EXISTS logic_trace (trace_id INTEGER PRIMARY KEY AUTOINCREMENT, timestamp DATETIME DEFAULT CURRENT_TIMESTAMP, trigger_type TEXT, input_params TEXT, matched_rule_id TEXT, decision_path TEXT, result_voucher TEXT);
        CREATE VIEW IF NOT EXISTS v_logic_trace_summary AS
          SELECT timestamp AS time, trigger_type, matched_rule_id, result_voucher FROM logic_trace ORDER BY trace_id DESC;
        CREATE TABLE IF NOT EXISTS join_flags (girl_id TEXT PRIMARY KEY, is_join INTEGER);
        CREATE TABLE IF NOT EXISTS kill_flags (boss_id TEXT PRIMARY KEY, is_kill INTEGER);
        CREATE TABLE IF NOT EXISTS clear_l1 (script_id TEXT PRIMARY KEY, clear_s31 INTEGER DEFAULT 0, clear_s34 INTEGER DEFAULT 0, clear_s35 INTEGER DEFAULT 0);
        CREATE VIEW IF NOT EXISTS secret_any_r09 AS
          SELECT CASE WHEN EXISTS (SELECT 1 FROM clear_l1 WHERE clear_s31 = 1 OR clear_s34 = 1 OR clear_s35 = 1) THEN 1 ELSE 0 END AS is_any;
        CREATE VIEW IF NOT EXISTS v_gate_secret_r09 AS
          SELECT is_any AS gate_open FROM secret_any_r09;
        CREATE TABLE IF NOT EXISTS story_cmd_history (
          cmd_id INTEGER PRIMARY KEY AUTOINCREMENT,
          domain TEXT NOT NULL,
          cmd_type TEXT NOT NULL,
          trace_id TEXT,
          session_id TEXT,
          payload_json TEXT,
          status TEXT NOT NULL,
          wasm_result_json TEXT,
          error_text TEXT,
          effect_applied INTEGER DEFAULT 0,
          created_at INTEGER,
          updated_at INTEGER
        );
        CREATE INDEX IF NOT EXISTS idx_story_cmd_session_status ON story_cmd_history(session_id, status);
        CREATE VIEW IF NOT EXISTS v_story_cmd_history_fid AS
          SELECT
            cmd_id AS FID_SQL_STORY_CMD_001,
            domain AS FID_SQL_STORY_CMD_002,
            cmd_type AS FID_SQL_STORY_CMD_003,
            trace_id AS FID_SQL_STORY_CMD_004,
            session_id AS FID_SQL_STORY_CMD_005,
            payload_json AS FID_SQL_STORY_CMD_006,
            status AS FID_SQL_STORY_CMD_007,
            wasm_result_json AS FID_SQL_STORY_CMD_008,
            error_text AS FID_SQL_STORY_CMD_009,
            effect_applied AS FID_SQL_STORY_CMD_010,
            created_at AS FID_SQL_STORY_CMD_011,
            updated_at AS FID_SQL_STORY_CMD_012
          FROM story_cmd_history;

        CREATE TRIGGER IF NOT EXISTS trg_v_story_cmd_history_fid_ins
        INSTEAD OF INSERT ON v_story_cmd_history_fid
        BEGIN
          INSERT INTO story_cmd_history (
            cmd_id,
            domain,
            cmd_type,
            trace_id,
            session_id,
            payload_json,
            status,
            wasm_result_json,
            error_text,
            effect_applied,
            created_at,
            updated_at
          ) VALUES (
            NEW.FID_SQL_STORY_CMD_001,
            NEW.FID_SQL_STORY_CMD_002,
            NEW.FID_SQL_STORY_CMD_003,
            NEW.FID_SQL_STORY_CMD_004,
            NEW.FID_SQL_STORY_CMD_005,
            NEW.FID_SQL_STORY_CMD_006,
            COALESCE(NEW.FID_SQL_STORY_CMD_007, 'PERSISTED'),
            NEW.FID_SQL_STORY_CMD_008,
            NEW.FID_SQL_STORY_CMD_009,
            COALESCE(NEW.FID_SQL_STORY_CMD_010, 0),
            COALESCE(NEW.FID_SQL_STORY_CMD_011, CAST(strftime('%s', 'now') AS INTEGER) * 1000),
            COALESCE(NEW.FID_SQL_STORY_CMD_012, CAST(strftime('%s', 'now') AS INTEGER) * 1000)
          );
        END;

        CREATE TRIGGER IF NOT EXISTS trg_v_story_cmd_history_fid_upd
        INSTEAD OF UPDATE ON v_story_cmd_history_fid
        BEGIN
          UPDATE story_cmd_history
          SET
            domain = NEW.FID_SQL_STORY_CMD_002,
            cmd_type = NEW.FID_SQL_STORY_CMD_003,
            trace_id = NEW.FID_SQL_STORY_CMD_004,
            session_id = NEW.FID_SQL_STORY_CMD_005,
            payload_json = NEW.FID_SQL_STORY_CMD_006,
            status = NEW.FID_SQL_STORY_CMD_007,
            wasm_result_json = NEW.FID_SQL_STORY_CMD_008,
            error_text = NEW.FID_SQL_STORY_CMD_009,
            effect_applied = NEW.FID_SQL_STORY_CMD_010,
            created_at = NEW.FID_SQL_STORY_CMD_011,
            updated_at = COALESCE(NEW.FID_SQL_STORY_CMD_012, CAST(strftime('%s', 'now') AS INTEGER) * 1000)
          WHERE cmd_id = OLD.FID_SQL_STORY_CMD_001;
        END;

        CREATE TABLE IF NOT EXISTS story_state (
          session_id TEXT PRIMARY KEY,
          current_script TEXT,
          fsm_state INTEGER,
          player_attr INTEGER,
          player_gold INTEGER,
          last_cmd_id INTEGER,
          updated_at INTEGER
        );
        CREATE VIEW IF NOT EXISTS v_story_state_fid AS
          SELECT
            session_id AS FID_SQL_STORY_STATE_001,
            current_script AS FID_SQL_STORY_STATE_002,
            fsm_state AS FID_SQL_STORY_STATE_003,
            player_attr AS FID_SQL_STORY_STATE_004,
            player_gold AS FID_SQL_STORY_STATE_005,
            last_cmd_id AS FID_SQL_STORY_STATE_006,
            updated_at AS FID_SQL_STORY_STATE_007
          FROM story_state;

        CREATE TRIGGER IF NOT EXISTS trg_v_story_state_fid_ins
        INSTEAD OF INSERT ON v_story_state_fid
        BEGIN
          INSERT INTO story_state (
            session_id,
            current_script,
            fsm_state,
            player_attr,
            player_gold,
            last_cmd_id,
            updated_at
          ) VALUES (
            NEW.FID_SQL_STORY_STATE_001,
            NEW.FID_SQL_STORY_STATE_002,
            NEW.FID_SQL_STORY_STATE_003,
            NEW.FID_SQL_STORY_STATE_004,
            NEW.FID_SQL_STORY_STATE_005,
            NEW.FID_SQL_STORY_STATE_006,
            COALESCE(NEW.FID_SQL_STORY_STATE_007, CAST(strftime('%s', 'now') AS INTEGER) * 1000)
          )
          ON CONFLICT(session_id) DO UPDATE SET
            current_script = COALESCE(excluded.current_script, story_state.current_script),
            fsm_state = COALESCE(excluded.fsm_state, story_state.fsm_state),
            player_attr = COALESCE(excluded.player_attr, story_state.player_attr),
            player_gold = COALESCE(excluded.player_gold, story_state.player_gold),
            last_cmd_id = COALESCE(excluded.last_cmd_id, story_state.last_cmd_id),
            updated_at = excluded.updated_at;
        END;

        CREATE TRIGGER IF NOT EXISTS trg_v_story_state_fid_upd
        INSTEAD OF UPDATE ON v_story_state_fid
        BEGIN
          UPDATE story_state
          SET
            current_script = NEW.FID_SQL_STORY_STATE_002,
            fsm_state = NEW.FID_SQL_STORY_STATE_003,
            player_attr = NEW.FID_SQL_STORY_STATE_004,
            player_gold = NEW.FID_SQL_STORY_STATE_005,
            last_cmd_id = NEW.FID_SQL_STORY_STATE_006,
            updated_at = COALESCE(NEW.FID_SQL_STORY_STATE_007, CAST(strftime('%s', 'now') AS INTEGER) * 1000)
          WHERE session_id = OLD.FID_SQL_STORY_STATE_001;
        END;

        CREATE TABLE IF NOT EXISTS field_registry (
          fid TEXT PRIMARY KEY,
          component TEXT NOT NULL,
          field_name TEXT NOT NULL,
          current_location TEXT,
          description TEXT,
          data_type TEXT,
          category TEXT,
          data_source TEXT,
          recommend_location TEXT,
          req_id TEXT,
          logic_desc TEXT,
          created_at INTEGER,
          updated_at INTEGER
        );

        CREATE UNIQUE INDEX IF NOT EXISTS idx_field_registry_component_field ON field_registry(component, field_name);
      `;
            this.db.exec(schema);
        }
    }

    private selfCheckFidViewsWritable(): void {
        if (!this.db) return;
        if (this.fidViewWriteChecked) return;
        this.fidViewWriteChecked = true;

        try {
            const now = Date.now();
            this.db.exec('SAVEPOINT fid_view_check;');
            this.db.exec({
                sql: `
        INSERT INTO v_story_state_fid (FID_SQL_STORY_STATE_001, FID_SQL_STORY_STATE_007)
        VALUES (?, ?)
      `,
                bind: ['sess_fid_check', now],
            });
            this.db.exec({
                sql: `
        UPDATE v_story_state_fid
        SET FID_SQL_STORY_STATE_002 = ?, FID_SQL_STORY_STATE_007 = ?
        WHERE FID_SQL_STORY_STATE_001 = ?
      `,
                bind: ['script_fid_check', now, 'sess_fid_check'],
            });
            this.db.exec({
                sql: `
        INSERT INTO v_story_cmd_history_fid (
          FID_SQL_STORY_CMD_002, FID_SQL_STORY_CMD_003, FID_SQL_STORY_CMD_005,
          FID_SQL_STORY_CMD_006, FID_SQL_STORY_CMD_007, FID_SQL_STORY_CMD_011, FID_SQL_STORY_CMD_012
        )
        VALUES (?, ?, ?, ?, ?, ?, ?)
      `,
                bind: ['STORY', 'STORY_NEXT', 'sess_fid_check', '{}', 'PERSISTED', now, now],
            });
            this.db.exec({
                sql: `
        UPDATE v_story_cmd_history_fid
        SET FID_SQL_STORY_CMD_007 = ?, FID_SQL_STORY_CMD_012 = ?
        WHERE FID_SQL_STORY_CMD_005 = ?
      `,
                bind: ['COMMITTED', now, 'sess_fid_check'],
            });
            this.db.exec('ROLLBACK TO fid_view_check;');
            this.db.exec('RELEASE fid_view_check;');
        } catch (e: any) {
            try {
                this.db.exec('ROLLBACK TO fid_view_check;');
                this.db.exec('RELEASE fid_view_check;');
            } catch { }
            void TelemetryReporter.report({
                type: 'LOG',
                name: 'fid_view_writable_check',
                status: 'failed',
                data: { message: e?.message ? String(e.message) : String(e) },
            });
        }
    }

    private ensureStoryCmdAppliedColumn(): void {
        if (!this.db) return;
        try {
            const table = this.tableByFid('FID_SQL_STORY_CMD_001');
            const cols = this.db.selectObjects(`PRAGMA table_info(${table})`) as any[];
            const targetCol = this.columnByFid('FID_SQL_STORY_CMD_010');
            const has = (cols || []).some((c: any) => String(c?.name ?? '') === targetCol);
            if (has) return;
            this.db.exec(`ALTER TABLE ${table} ADD COLUMN ${targetCol} INTEGER DEFAULT 0;`);
        } catch { }
    }

    private ensureFieldRegistrySchemaAndSeed(): void {
        if (!this.db) return;
        if (this.ensuredFieldRegistrySchema) return;

        try {
            this.db.exec(`
        CREATE TABLE IF NOT EXISTS field_registry (
          fid TEXT PRIMARY KEY,
          component TEXT NOT NULL,
          field_name TEXT NOT NULL,
          current_location TEXT,
          description TEXT,
          data_type TEXT,
          category TEXT,
          data_source TEXT,
          recommend_location TEXT,
          req_id TEXT,
          logic_desc TEXT,
          created_at INTEGER,
          updated_at INTEGER
        );
        CREATE UNIQUE INDEX IF NOT EXISTS idx_field_registry_component_field ON field_registry(component, field_name);
      `);

            const rows = this.db.selectObjects('SELECT COUNT(1) AS c FROM field_registry');
            const c = rows && rows.length ? Number(rows[0]?.c ?? 0) : 0;
            if (c === 0) {
                const now = Date.now();
                this.db.exec({
                    sql: `
            INSERT INTO field_registry (
              fid, component, field_name,
              current_location, description, data_type,
              category, data_source, recommend_location,
              req_id, logic_desc, created_at, updated_at
            ) VALUES
              ('FID_SQL_STORY_CMD_001', 'SQL.story_cmd_history', 'cmd_id', 'schema.sql', '命令自增主键', 'INTEGER', '系统字段', 'SQLite', 'schema.sql', 'DC-STORY', '用于严格顺序消费命令', ?, ?),
              ('FID_SQL_STORY_CMD_002', 'SQL.story_cmd_history', 'domain', 'schema.sql', '命令归属业务域', 'TEXT', '系统字段', 'DC', 'schema.sql', 'DC-STORY', '用于区分不同业务域命令', ?, ?),
              ('FID_SQL_STORY_CMD_003', 'SQL.story_cmd_history', 'cmd_type', 'schema.sql', '命令类型字符串', 'TEXT', '系统字段', 'DC', 'story_command_driver.json', 'DC-STORY', '用于映射到 handler 并执行', ?, ?),
              ('FID_SQL_STORY_CMD_004', 'SQL.story_cmd_history', 'trace_id', 'schema.sql', '链路追踪ID', 'TEXT', '系统字段', 'DC', 'TelemetryReporter', 'DC-STORY', '用于埋点/日志关联', ?, ?),
              ('FID_SQL_STORY_CMD_005', 'SQL.story_cmd_history', 'session_id', 'schema.sql', '会话ID', 'TEXT', '系统字段', 'DC', 'StoryInputDC.getSessionId', 'DC-STORY', '用于按会话串行消费命令', ?, ?),
              ('FID_SQL_STORY_CMD_006', 'SQL.story_cmd_history', 'payload_json', 'schema.sql', '命令参数(JSON字符串)', 'TEXT', '业务字段', 'DC', 'StoryInputDC', 'DC-STORY', '承载 choiceIdx/optionId/cost 等参数', ?, ?),
              ('FID_SQL_STORY_CMD_007', 'SQL.story_cmd_history', 'status', 'schema.sql', '命令执行状态', 'TEXT', '系统字段', 'CommandDriver', 'StoryCommandDriver', 'DC-STORY', 'PERSISTED/EXECUTING/COMMITTED/REJECTED/FAILED', ?, ?),
              ('FID_SQL_STORY_CMD_008', 'SQL.story_cmd_history', 'wasm_result_json', 'schema.sql', '执行结果(JSON字符串)', 'TEXT', '系统字段', 'WASM/Driver', 'StorySerializer', 'DC-STORY', '保存可重放的结果', ?, ?),
              ('FID_SQL_STORY_CMD_009', 'SQL.story_cmd_history', 'error_text', 'schema.sql', '错误信息', 'TEXT', '系统字段', 'Driver', 'StoryCommandDriver', 'DC-STORY', 'FAILED 时记录错误信息', ?, ?),
              ('FID_SQL_STORY_CMD_010', 'SQL.story_cmd_history', 'effect_applied', 'schema.sql', '是否已应用前端效果', 'INTEGER', '系统字段', 'Driver', 'StoryCommandDriver.applyEffect', 'DC-STORY', '0=未播效果，1=已播效果，防止重放重复', ?, ?),
              ('FID_SQL_STORY_CMD_011', 'SQL.story_cmd_history', 'created_at', 'schema.sql', '创建时间戳(ms)', 'INTEGER', '系统字段', 'Driver', 'SqliteAdapter.insertStoryCommand', 'DC-STORY', '用于审计与排序', ?, ?),
              ('FID_SQL_STORY_CMD_012', 'SQL.story_cmd_history', 'updated_at', 'schema.sql', '更新时间戳(ms)', 'INTEGER', '系统字段', 'Driver', 'SqliteAdapter.updateStoryCommand', 'DC-STORY', '用于审计与排障', ?, ?),

              ('FID_SQL_STORY_STATE_001', 'SQL.story_state', 'session_id', 'schema.sql', '会话ID', 'TEXT', '系统字段', 'Driver', 'SqliteAdapter.upsertStoryState', 'DC-STORY', '作为 story_state 主键', ?, ?),
              ('FID_SQL_STORY_STATE_002', 'SQL.story_state', 'current_script', 'schema.sql', '当前脚本ID', 'TEXT', '业务字段', 'Driver', 'StoryCommandDriver', 'DC-STORY', '分支切换后更新当前脚本', ?, ?),
              ('FID_SQL_STORY_STATE_003', 'SQL.story_state', 'fsm_state', 'schema.sql', 'WASM剧情FSM状态', 'INTEGER', '业务字段', 'WASM', 'StoryWasmAdapter', 'DC-STORY', '用于恢复/调试状态机', ?, ?),
              ('FID_SQL_STORY_STATE_004', 'SQL.story_state', 'player_attr', 'schema.sql', '玩家属性值', 'INTEGER', '业务字段', 'WASM', 'StoryWasmAdapter', 'DC-STORY', '用于属性校验与显示', ?, ?),
              ('FID_SQL_STORY_STATE_005', 'SQL.story_state', 'player_gold', 'schema.sql', '玩家金币余额', 'INTEGER', '业务字段', 'WASM', 'StoryWasmAdapter', 'DC-STORY', '用于扣费/显示', ?, ?),
              ('FID_SQL_STORY_STATE_006', 'SQL.story_state', 'last_cmd_id', 'schema.sql', '最后消费的命令ID', 'INTEGER', '系统字段', 'Driver', 'StoryCommandDriver', 'DC-STORY', '用于快速定位消费进度', ?, ?),
              ('FID_SQL_STORY_STATE_007', 'SQL.story_state', 'updated_at', 'schema.sql', '更新时间戳(ms)', 'INTEGER', '系统字段', 'Driver', 'SqliteAdapter.upsertStoryState', 'DC-STORY', '用于审计与排障', ?, ?)
          `,
                    bind: new Array(19 * 2).fill(now),
                });
            }
        } catch { }

        this.fidCacheLoaded = false;
        this.ensuredFieldRegistrySchema = true;
    }

    private ensureChatSchemaAndSeed(): void {
        if (!this.db) return;

        const sql = `
      CREATE TABLE IF NOT EXISTS chat_intent_rules (
        rule_id TEXT PRIMARY KEY,
        pattern TEXT NOT NULL,
        intent TEXT NOT NULL,
        priority INTEGER DEFAULT 0,
        is_active INTEGER DEFAULT 1
      );

      CREATE TABLE IF NOT EXISTS chat_templates (
        tpl_id TEXT PRIMARY KEY,
        char_id TEXT NOT NULL,
        intent TEXT NOT NULL,
        template TEXT NOT NULL,
        priority INTEGER DEFAULT 0,
        is_active INTEGER DEFAULT 1
      );

      CREATE TABLE IF NOT EXISTS chat_trace (
        trace_id INTEGER PRIMARY KEY AUTOINCREMENT,
        timestamp DATETIME DEFAULT CURRENT_TIMESTAMP,
        char_id TEXT,
        user_text TEXT,
        intent TEXT,
        template_id TEXT,
        reply_text TEXT,
        decision_path TEXT
      );

      CREATE VIEW IF NOT EXISTS v_chat_trace_latest AS
        SELECT
          timestamp AS time,
          char_id,
          intent,
          template_id,
          substr(user_text, 1, 60) AS user_preview,
          substr(reply_text, 1, 60) AS reply_preview,
          decision_path
        FROM chat_trace
        ORDER BY trace_id DESC;
    `;
        this.db.exec(sql);

        const rows = this.db.selectObjects('SELECT COUNT(1) AS c FROM chat_templates');
        const c = rows && rows.length ? Number(rows[0]?.c ?? 0) : 0;
        if (c > 0) return;

        this.db.exec({
            sql: `
        INSERT INTO chat_templates (tpl_id, char_id, intent, template, priority, is_active)
        VALUES
          ('tpl_default_empty', '*', 'EMPTY', '({charId}) 我在。', 100, 1),
          ('tpl_default_echo', '*', 'ECHO', '({charId}) 我听到你说：“{userText}”。我在这儿，继续聊吧。', 10, 1);
      `
        });
    }

    private ensurePaySchema(): void {
        if (!this.db) return;

        const sql = `
      CREATE TABLE IF NOT EXISTS pay_processed (
        transaction_id TEXT PRIMARY KEY,
        sku TEXT,
        diamonds INTEGER,
        paid_at DATETIME,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        trace_id TEXT
      );

      CREATE TABLE IF NOT EXISTS pay_trace (
        trace_id INTEGER PRIMARY KEY AUTOINCREMENT,
        timestamp DATETIME DEFAULT CURRENT_TIMESTAMP,
        event_type TEXT,
        transaction_id TEXT,
        sku TEXT,
        diamonds INTEGER,
        bal_before INTEGER,
        bal_after INTEGER,
        vip_level INTEGER,
        duplicated INTEGER,
        latency_ms INTEGER,
        decision_path TEXT
      );

      CREATE VIEW IF NOT EXISTS v_pay_trace_latest AS
        SELECT
          timestamp AS time,
          event_type,
          transaction_id,
          sku,
          diamonds,
          bal_before,
          bal_after,
          vip_level,
          duplicated,
          latency_ms,
          decision_path
        FROM pay_trace
        ORDER BY trace_id DESC;
    `;

        this.db.exec(sql);
        this.ensuredPaySchema = true;
    }

    private ensureStrategySchemaAndSeed(): void {
        if (!this.db) return;
        if (this.ensuredStrategySchema) return;

        const sql = `
      CREATE TABLE IF NOT EXISTS strategy_char_state (
        key TEXT PRIMARY KEY,
        lv INTEGER NOT NULL,
        exp INTEGER NOT NULL,
        attr0 INTEGER NOT NULL,
        attr1 INTEGER NOT NULL,
        attr2 INTEGER NOT NULL,
        pow INTEGER NOT NULL,
        updated_at INTEGER
      );

      CREATE TABLE IF NOT EXISTS strategy_inventory (
        mat_id INTEGER PRIMARY KEY,
        qty INTEGER NOT NULL
      );

      CREATE TABLE IF NOT EXISTS strategy_skin_rules (
        skin_id INTEGER PRIMARY KEY,
        unlocked INTEGER NOT NULL,
        min_lv INTEGER NOT NULL
      );

      CREATE TABLE IF NOT EXISTS strategy_char_skin (
        key TEXT PRIMARY KEY,
        skin_id INTEGER NOT NULL,
        updated_at INTEGER
      );

      CREATE TABLE IF NOT EXISTS strategy_facts (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        type TEXT NOT NULL,
        key TEXT,
        trace_id TEXT,
        payload TEXT,
        created_at INTEGER
      );

      CREATE TABLE IF NOT EXISTS strategy_consumption (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        key TEXT NOT NULL,
        trace_id TEXT,
        mat_id INTEGER NOT NULL,
        qty INTEGER NOT NULL,
        created_at INTEGER
      );
    `;
        this.db.exec(sql);

        const inv = this.db.selectObjects('SELECT COUNT(1) AS c FROM strategy_inventory');
        const invCount = inv && inv.length ? Number(inv[0]?.c ?? 0) : 0;
        if (invCount === 0) {
            const rows: string[] = [];
            for (let i = 1; i <= 40; i += 1) rows.push(`(${i}, 1)`);
            this.db.exec(`INSERT INTO strategy_inventory (mat_id, qty) VALUES ${rows.join(',')};`);
        }

        const skins = this.db.selectObjects('SELECT COUNT(1) AS c FROM strategy_skin_rules');
        const skinCount = skins && skins.length ? Number(skins[0]?.c ?? 0) : 0;
        if (skinCount === 0) {
            this.db.exec(`
        INSERT INTO strategy_skin_rules (skin_id, unlocked, min_lv) VALUES
          (1, 1, 1),
          (2, 0, 3),
          (3, 0, 5),
          (4, 0, 8);
      `);
        }

        this.ensuredStrategySchema = true;
    }

    private ensureRhythmSchemaAndSeed(): void {
        if (!this.db) return;
        if (this.ensuredRhythmSchema) return;

        const sql = `
      CREATE TABLE IF NOT EXISTS rhythm_rules (
        rule_id TEXT PRIMARY KEY,
        min_score INTEGER NOT NULL,
        grade TEXT NOT NULL,
        reward_voucher TEXT
      );

      CREATE TABLE IF NOT EXISTS rhythm_runs (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        trace_id TEXT,
        created_at INTEGER,
        seed INTEGER,
        length_ms INTEGER,
        beat_count INTEGER,
        score INTEGER,
        combo INTEGER,
        max_combo INTEGER,
        perfect_count INTEGER,
        good_count INTEGER,
        miss_count INTEGER,
        time_ms INTEGER,
        token INTEGER,
        grade TEXT,
        reward_voucher TEXT
      );

      CREATE TABLE IF NOT EXISTS rhythm_cmd_history (
        cmd_id INTEGER PRIMARY KEY AUTOINCREMENT,
        session_id TEXT,
        cmd_type TEXT NOT NULL,
        trace_id TEXT,
        payload_json TEXT,
        status TEXT,
        wasm_result_json TEXT,
        error_text TEXT,
        effect_applied INTEGER DEFAULT 0,
        created_at INTEGER,
        updated_at INTEGER
      );

      CREATE VIEW IF NOT EXISTS v_rhythm_cmd_history_latest AS
        SELECT
          created_at AS time,
          trace_id,
          session_id,
          cmd_id,
          cmd_type,
          status,
          effect_applied
        FROM rhythm_cmd_history
        ORDER BY cmd_id DESC;

      CREATE VIEW IF NOT EXISTS v_rhythm_runs_latest AS
        SELECT
          created_at AS time,
          trace_id,
          score,
          combo,
          max_combo,
          perfect_count,
          good_count,
          miss_count,
          grade,
          reward_voucher
        FROM rhythm_runs
        ORDER BY id DESC;
    `;

        this.db.exec(sql);

        const rules = this.db.selectObjects('SELECT COUNT(1) AS c FROM rhythm_rules');
        const ruleCount = rules && rules.length ? Number(rules[0]?.c ?? 0) : 0;
        if (ruleCount === 0) {
            this.db.exec(`
        INSERT INTO rhythm_rules (rule_id, min_score, grade, reward_voucher) VALUES
          ('M04_D', 0, 'D', NULL),
          ('M04_C', 300, 'C', 'VCH_RHYTHM_C'),
          ('M04_B', 1200, 'B', 'VCH_RHYTHM_B'),
          ('M04_A', 3000, 'A', 'VCH_RHYTHM_A'),
          ('M04_S', 6000, 'S', 'VCH_RHYTHM_S');
      `);
        }

        this.ensuredRhythmSchema = true;
    }

    query(sql: string, params: any[] = []): any[] {
        if (!this.db) throw new Error('Database not initialized');
        if (!this.ensuredPaySchema) this.ensurePaySchema();
        if (!this.ensuredStrategySchema) this.ensureStrategySchemaAndSeed();
        if (!this.ensuredRhythmSchema) this.ensureRhythmSchemaAndSeed();
        return this.db.selectObjects(sql, params);
    }

    run(sql: string, params: any[] = []): void {
        if (!this.db) throw new Error('Database not initialized');
        if (!this.ensuredPaySchema) this.ensurePaySchema();
        if (!this.ensuredStrategySchema) this.ensureStrategySchemaAndSeed();
        if (!this.ensuredRhythmSchema) this.ensureRhythmSchemaAndSeed();
        this.db.exec({ sql, bind: params });
    }

    async transaction<T>(fn: () => Promise<T>): Promise<T> {
        await this.init();

        const isOuter = this.txDepth === 0;
        if (isOuter) this.run('BEGIN IMMEDIATE');
        this.txDepth += 1;
        try {
            const out = await fn();
            this.txDepth -= 1;
            if (isOuter) this.run('COMMIT');
            return out;
        } catch (e) {
            this.txDepth = Math.max(0, this.txDepth - 1);
            if (isOuter) {
                try {
                    this.run('ROLLBACK');
                } catch { }
            }
            throw e;
        }
    }

    insertStoryCommand(payload: {
        domain: string;
        cmdType: string;
        traceId?: string;
        sessionId?: string;
        payload: any;
        status: string;
    }): number {
        const now = Date.now();
        const t = this.tableByFid('FID_SQL_STORY_CMD_001');
        const cols = [
            this.columnByFid('FID_SQL_STORY_CMD_002'),
            this.columnByFid('FID_SQL_STORY_CMD_003'),
            this.columnByFid('FID_SQL_STORY_CMD_004'),
            this.columnByFid('FID_SQL_STORY_CMD_005'),
            this.columnByFid('FID_SQL_STORY_CMD_006'),
            this.columnByFid('FID_SQL_STORY_CMD_007'),
            this.columnByFid('FID_SQL_STORY_CMD_008'),
            this.columnByFid('FID_SQL_STORY_CMD_009'),
            this.columnByFid('FID_SQL_STORY_CMD_010'),
            this.columnByFid('FID_SQL_STORY_CMD_011'),
            this.columnByFid('FID_SQL_STORY_CMD_012'),
        ];
        this.run(
            `
        INSERT INTO ${t} (${cols.join(', ')})
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      `,
            [
                String(payload?.domain ?? 'STORY'),
                String(payload?.cmdType ?? ''),
                payload?.traceId ?? null,
                payload?.sessionId ?? null,
                JSON.stringify(payload?.payload ?? {}),
                String(payload?.status ?? 'PERSISTED'),
                null,
                null,
                0,
                now,
                now,
            ]
        );
        const rows = this.query('SELECT last_insert_rowid() AS id');
        return rows && rows.length ? Number(rows[0]?.id ?? 0) : 0;
    }

    updateStoryCommand(cmdId: number, patch: { status: string; wasmResult?: any; errorText?: string | null }): void {
        const id = Number(cmdId ?? 0) | 0;
        const now = Date.now();
        const wasmJson = patch?.wasmResult !== undefined ? JSON.stringify(patch.wasmResult) : null;
        const t = this.tableByFid('FID_SQL_STORY_CMD_001');
        const cStatus = this.columnByFid('FID_SQL_STORY_CMD_007');
        const cWasm = this.columnByFid('FID_SQL_STORY_CMD_008');
        const cErr = this.columnByFid('FID_SQL_STORY_CMD_009');
        const cUpdatedAt = this.columnByFid('FID_SQL_STORY_CMD_012');
        const cCmdId = this.columnByFid('FID_SQL_STORY_CMD_001');
        this.run(
            `
        UPDATE ${t}
        SET ${cStatus} = ?,
            ${cWasm} = COALESCE(?, ${cWasm}),
            ${cErr} = COALESCE(?, ${cErr}),
            ${cUpdatedAt} = ?
        WHERE ${cCmdId} = ?
      `,
            [String(patch?.status ?? 'UNKNOWN'), wasmJson, patch?.errorText ?? null, now, id]
        );
    }

    markStoryCommandEffectApplied(cmdId: number, applied: boolean = true): void {
        const id = Number(cmdId ?? 0) | 0;
        const now = Date.now();
        const t = this.tableByFid('FID_SQL_STORY_CMD_001');
        const cApplied = this.columnByFid('FID_SQL_STORY_CMD_010');
        const cUpdatedAt = this.columnByFid('FID_SQL_STORY_CMD_012');
        const cCmdId = this.columnByFid('FID_SQL_STORY_CMD_001');
        this.run(
            `
        UPDATE ${t}
        SET ${cApplied} = ?,
            ${cUpdatedAt} = ?
        WHERE ${cCmdId} = ?
      `,
            [applied ? 1 : 0, now, id]
        );
    }

    upsertStoryState(payload: {
        sessionId: string;
        currentScript?: string | null;
        fsmState?: number | null;
        playerAttr?: number | null;
        playerGold?: number | null;
        lastCmdId?: number | null;
    }): void {
        const now = Date.now();
        const sid = String(payload?.sessionId ?? '').trim() || 'sess_01';
        const t = this.tableByFid('FID_SQL_STORY_STATE_001');
        const cSid = this.columnByFid('FID_SQL_STORY_STATE_001');
        const cCur = this.columnByFid('FID_SQL_STORY_STATE_002');
        const cFsm = this.columnByFid('FID_SQL_STORY_STATE_003');
        const cAttr = this.columnByFid('FID_SQL_STORY_STATE_004');
        const cGold = this.columnByFid('FID_SQL_STORY_STATE_005');
        const cLast = this.columnByFid('FID_SQL_STORY_STATE_006');
        const cUpdatedAt = this.columnByFid('FID_SQL_STORY_STATE_007');
        this.run(
            `
        INSERT INTO ${t} (
          ${cSid}, ${cCur}, ${cFsm}, ${cAttr}, ${cGold}, ${cLast}, ${cUpdatedAt}
        ) 
        VALUES (?, ?, ?, ?, ?, ?, ?)
        ON CONFLICT(${cSid}) DO UPDATE SET
          ${cCur} = COALESCE(excluded.${cCur}, ${t}.${cCur}),
          ${cFsm} = COALESCE(excluded.${cFsm}, ${t}.${cFsm}),
          ${cAttr} = COALESCE(excluded.${cAttr}, ${t}.${cAttr}),
          ${cGold} = COALESCE(excluded.${cGold}, ${t}.${cGold}),
          ${cLast} = COALESCE(excluded.${cLast}, ${t}.${cLast}),
          ${cUpdatedAt} = excluded.${cUpdatedAt}
      `,
            [
                sid,
                payload?.currentScript ?? null,
                payload?.fsmState ?? null,
                payload?.playerAttr ?? null,
                payload?.playerGold ?? null,
                payload?.lastCmdId ?? null,
                now,
            ]
        );
    }

    listPendingStoryCommands(sessionId: string): Array<{
        cmd_id: number;
        cmd_type: string;
        trace_id: string | null;
        payload_json: string | null;
        status: string;
        wasm_result_json: string | null;
        effect_applied: number;
    }> {
        const sid = String(sessionId ?? '').trim() || 'sess_01';
        const t = this.tableByFid('FID_SQL_STORY_CMD_001');
        const cCmdId = this.columnByFid('FID_SQL_STORY_CMD_001');
        const cCmdType = this.columnByFid('FID_SQL_STORY_CMD_003');
        const cTrace = this.columnByFid('FID_SQL_STORY_CMD_004');
        const cPayload = this.columnByFid('FID_SQL_STORY_CMD_006');
        const cStatus = this.columnByFid('FID_SQL_STORY_CMD_007');
        const cWasm = this.columnByFid('FID_SQL_STORY_CMD_008');
        const cApplied = this.columnByFid('FID_SQL_STORY_CMD_010');
        const cSession = this.columnByFid('FID_SQL_STORY_CMD_005');
        const rows = this.query(
            `
        SELECT ${cCmdId}, ${cCmdType}, ${cTrace}, ${cPayload}, ${cStatus}, ${cWasm}, ${cApplied}
        FROM ${t}
        WHERE ${cSession} = ?
          AND COALESCE(${cApplied}, 0) = 0
          AND ${cStatus} IN ('PERSISTED', 'EXECUTING', 'COMMITTED', 'REJECTED')
        ORDER BY ${cCmdId} ASC
      `,
            [sid]
        );
        return (rows || []).map((r: any) => ({
            cmd_id: Number(r?.[cCmdId] ?? 0) | 0,
            cmd_type: String(r?.[cCmdType] ?? ''),
            trace_id: r?.[cTrace] != null ? String(r?.[cTrace]) : null,
            payload_json: r?.[cPayload] != null ? String(r?.[cPayload]) : null,
            status: String(r?.[cStatus] ?? ''),
            wasm_result_json: r?.[cWasm] != null ? String(r?.[cWasm]) : null,
            effect_applied: Number(r?.[cApplied] ?? 0) | 0,
        }));
    }

    resolveRhythmReward(score: number): { ruleId: string; grade: string; rewardVoucher: string | null } {
        const s = Number(score ?? 0) | 0;
        const rows = this.query(
            'SELECT rule_id, grade, reward_voucher FROM rhythm_rules WHERE min_score <= ? ORDER BY min_score DESC LIMIT 1',
            [s]
        );
        if (rows && rows.length) {
            const r = rows[0];
            return {
                ruleId: String(r?.rule_id ?? 'M04_D'),
                grade: String(r?.grade ?? 'D'),
                rewardVoucher: r?.reward_voucher != null ? String(r.reward_voucher) : null,
            };
        }
        return { ruleId: 'M04_D', grade: 'D', rewardVoucher: null };
    }

    writeRhythmRun(payload: {
        traceId: string;
        seed: number;
        lengthMs: number;
        beatCount: number;
        score: number;
        combo: number;
        maxCombo: number;
        perfectCount: number;
        goodCount: number;
        missCount: number;
        timeMs: number;
        token: number;
        grade: string;
        rewardVoucher: string | null;
    }): void {
        const traceId = String(payload?.traceId ?? '') || `m04-submit-${Date.now()}`;
        this.run(
            `
        INSERT INTO rhythm_runs (
          trace_id, created_at, seed, length_ms, beat_count,
          score, combo, max_combo, perfect_count, good_count, miss_count,
          time_ms, token, grade, reward_voucher
        )
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      `,
            [
                traceId,
                Date.now(),
                Number(payload?.seed ?? 0) | 0,
                Number(payload?.lengthMs ?? 0) | 0,
                Number(payload?.beatCount ?? 0) | 0,
                Number(payload?.score ?? 0) | 0,
                Number(payload?.combo ?? 0) | 0,
                Number(payload?.maxCombo ?? 0) | 0,
                Number(payload?.perfectCount ?? 0) | 0,
                Number(payload?.goodCount ?? 0) | 0,
                Number(payload?.missCount ?? 0) | 0,
                Number(payload?.timeMs ?? 0) | 0,
                Number(payload?.token ?? 0) >>> 0,
                String(payload?.grade ?? 'D'),
                payload?.rewardVoucher ?? null,
            ]
        );
    }

    insertRhythmCommand(payload: {
        cmdType: string;
        traceId?: string;
        sessionId?: string;
        payload: any;
        status: string;
    }): number {
        const now = Date.now();
        const sid = String(payload?.sessionId ?? '').trim() || 'sess_m04';
        this.run(
            `
        INSERT INTO rhythm_cmd_history (
          session_id, cmd_type, trace_id, payload_json, status,
          wasm_result_json, error_text, effect_applied, created_at, updated_at
        )
        VALUES (?, ?, ?, ?, ?, NULL, NULL, ?, ?, ?)
      `,
            [
                sid,
                String(payload?.cmdType ?? ''),
                payload?.traceId ?? null,
                JSON.stringify(payload?.payload ?? {}),
                String(payload?.status ?? 'PERSISTED'),
                0,
                now,
                now,
            ]
        );
        const rows = this.query('SELECT last_insert_rowid() AS id');
        return rows && rows.length ? Number(rows[0]?.id ?? 0) : 0;
    }

    updateRhythmCommand(cmdId: number, patch: { status: string; wasmResult?: any; errorText?: string | null }): void {
        const id = Number(cmdId ?? 0) | 0;
        const now = Date.now();
        const wasmJson = patch?.wasmResult !== undefined ? JSON.stringify(patch.wasmResult) : null;
        this.run(
            `
        UPDATE rhythm_cmd_history
        SET status = ?,
            wasm_result_json = COALESCE(?, wasm_result_json),
            error_text = COALESCE(?, error_text),
            updated_at = ?
        WHERE cmd_id = ?
      `,
            [String(patch?.status ?? 'UNKNOWN'), wasmJson, patch?.errorText ?? null, now, id]
        );
    }

    markRhythmCommandEffectApplied(cmdId: number, applied: boolean = true): void {
        const id = Number(cmdId ?? 0) | 0;
        const now = Date.now();
        this.run(
            `
        UPDATE rhythm_cmd_history
        SET effect_applied = ?,
            updated_at = ?
        WHERE cmd_id = ?
      `,
            [applied ? 1 : 0, now, id]
        );
    }

    listPendingRhythmCommands(sessionId: string): Array<{
        cmd_id: number;
        cmd_type: string;
        trace_id: string | null;
        payload_json: string | null;
        status: string;
        wasm_result_json: string | null;
        error_text: string | null;
        effect_applied: number;
    }> {
        const sid = String(sessionId ?? '').trim() || 'sess_m04';
        const rows = this.query(
            `
        SELECT cmd_id, cmd_type, trace_id, payload_json, status, wasm_result_json, error_text, effect_applied
        FROM rhythm_cmd_history
        WHERE session_id = ?
          AND COALESCE(effect_applied, 0) = 0
          AND status IN ('PERSISTED', 'EXECUTING', 'COMMITTED', 'REJECTED')
        ORDER BY cmd_id ASC
      `,
            [sid]
        );
        return (rows || []).map((r: any) => ({
            cmd_id: Number(r?.cmd_id ?? 0) | 0,
            cmd_type: String(r?.cmd_type ?? ''),
            trace_id: r?.trace_id != null ? String(r.trace_id) : null,
            payload_json: r?.payload_json != null ? String(r.payload_json) : null,
            status: String(r?.status ?? ''),
            wasm_result_json: r?.wasm_result_json != null ? String(r.wasm_result_json) : null,
            error_text: r?.error_text != null ? String(r.error_text) : null,
            effect_applied: Number(r?.effect_applied ?? 0) | 0,
        }));
    }

    getStrategyCharState(key: string): { key: string; lv: number; exp: number; attr: number[]; pow: number } {
        const safeKey = String(key ?? '').trim() || 'default';
        const rows = this.query('SELECT key, lv, exp, attr0, attr1, attr2, pow FROM strategy_char_state WHERE key = ? LIMIT 1', [safeKey]);
        if (rows && rows.length) {
            const r = rows[0];
            return {
                key: safeKey,
                lv: Number(r?.lv ?? 1) | 0,
                exp: Number(r?.exp ?? 0) | 0,
                pow: Number(r?.pow ?? 0) | 0,
                attr: [Number(r?.attr0 ?? 0) | 0, Number(r?.attr1 ?? 0) | 0, Number(r?.attr2 ?? 0) | 0],
            };
        }

        const lv = 1;
        const exp = 0;
        const attr0 = 10;
        const attr1 = 10;
        const attr2 = 100;
        const pow = attr0 * 2 + attr1 + Math.floor(attr2 / 10) + lv * 50;
        this.run(
            'INSERT INTO strategy_char_state (key, lv, exp, attr0, attr1, attr2, pow, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
            [safeKey, lv, exp, attr0, attr1, attr2, pow, Date.now()]
        );
        this.run('INSERT OR REPLACE INTO strategy_char_skin (key, skin_id, updated_at) VALUES (?, ?, ?)', [safeKey, 1, Date.now()]);
        return { key: safeKey, lv, exp, pow, attr: [attr0, attr1, attr2] };
    }

    setStrategyCharState(key: string, state: { lv: number; exp: number; attr: number[]; pow: number }, traceId?: string): void {
        const safeKey = String(key ?? '').trim() || 'default';
        const lv = Number(state?.lv ?? 1) | 0;
        const exp = Number(state?.exp ?? 0) | 0;
        const attr0 = Number(state?.attr?.[0] ?? 0) | 0;
        const attr1 = Number(state?.attr?.[1] ?? 0) | 0;
        const attr2 = Number(state?.attr?.[2] ?? 0) | 0;
        const pow = Number(state?.pow ?? 0) | 0;
        this.run(
            `
      INSERT INTO strategy_char_state (key, lv, exp, attr0, attr1, attr2, pow, updated_at)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
      ON CONFLICT(key) DO UPDATE SET
        lv = excluded.lv,
        exp = excluded.exp,
        attr0 = excluded.attr0,
        attr1 = excluded.attr1,
        attr2 = excluded.attr2,
        pow = excluded.pow,
        updated_at = excluded.updated_at
    `,
            [safeKey, lv, exp, attr0, attr1, attr2, pow, Date.now()]
        );
        if (traceId) this.writeStrategyFact('CHAR_STATE', safeKey, traceId, { lv, exp, pow, attr0, attr1, attr2 });
    }

    getStrategySkinRule(skinId: number): { skinId: number; unlocked: number; minLv: number } {
        const sid = Number(skinId ?? 0) | 0;
        const rows = this.query('SELECT skin_id, unlocked, min_lv FROM strategy_skin_rules WHERE skin_id = ? LIMIT 1', [sid]);
        if (rows && rows.length) {
            const r = rows[0];
            return { skinId: sid, unlocked: Number(r?.unlocked ?? 0) | 0, minLv: Number(r?.min_lv ?? 1) | 0 };
        }
        return { skinId: sid, unlocked: 0, minLv: 1 };
    }

    setStrategyActiveSkin(key: string, skinId: number, traceId?: string): void {
        const safeKey = String(key ?? '').trim() || 'default';
        const sid = Number(skinId ?? 1) | 0;
        this.run('INSERT OR REPLACE INTO strategy_char_skin (key, skin_id, updated_at) VALUES (?, ?, ?)', [safeKey, sid, Date.now()]);
        if (traceId) this.writeStrategyFact('FACT_SKIN', safeKey, traceId, { skinId: sid });
    }

    getStrategyActiveSkin(key: string): { key: string; skinId: number } {
        const safeKey = String(key ?? '').trim() || 'default';
        const rows = this.query('SELECT key, skin_id FROM strategy_char_skin WHERE key = ? LIMIT 1', [safeKey]);
        if (rows && rows.length) {
            const r = rows[0];
            return { key: safeKey, skinId: Math.max(1, Number(r?.skin_id ?? 1) | 0) };
        }
        return { key: safeKey, skinId: 1 };
    }

    consumeStrategyMats(key: string, matIds: number[], traceId?: string): { ok: boolean; consumed: number; missing?: number[] } {
        const safeKey = String(key ?? '').trim() || 'default';
        const ids = Array.isArray(matIds) ? matIds.map((n) => (Number(n) | 0)).filter((n) => n > 0) : [];
        const missing: number[] = [];
        let consumed = 0;

        this.run('BEGIN IMMEDIATE');
        try {
            for (const id of ids) {
                const rows = this.query('SELECT qty FROM strategy_inventory WHERE mat_id = ? LIMIT 1', [id]);
                const qty = rows && rows.length ? Number(rows[0]?.qty ?? 0) | 0 : 0;
                if (qty <= 0) {
                    missing.push(id);
                    continue;
                }
                this.run('UPDATE strategy_inventory SET qty = qty - 1 WHERE mat_id = ?', [id]);
                this.run('INSERT INTO strategy_consumption (key, trace_id, mat_id, qty, created_at) VALUES (?, ?, ?, ?, ?)', [
                    safeKey,
                    traceId ?? null,
                    id,
                    1,
                    Date.now(),
                ]);
                consumed += 1;
            }

            if (missing.length > 0) {
                this.run('ROLLBACK');
                return { ok: false, consumed: 0, missing };
            }

            this.run('COMMIT');
            if (traceId) this.writeStrategyFact('CONSUME', safeKey, traceId, { consumed, matIds: ids });
            return { ok: true, consumed };
        } catch (e) {
            try {
                this.run('ROLLBACK');
            } catch { }
            return { ok: false, consumed: 0, missing: ids };
        }
    }

    private writeStrategyFact(type: string, key: string, traceId: string, payload: any): void {
        try {
            this.run('INSERT INTO strategy_facts (type, key, trace_id, payload, created_at) VALUES (?, ?, ?, ?, ?)', [
                type,
                key,
                traceId,
                JSON.stringify(payload ?? {}),
                Date.now(),
            ]);
        } catch { }
    }

    syncData(map: any): void {
        if (!this.db) throw new Error('Database not initialized');
        const sql = `
      INSERT OR REPLACE INTO branch_routing_rules (rule_id, input_beat_id, input_choice_code, target_script_id, target_pack_id, priority, is_active)
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `;
        for (const key in map) {
            const route = map[key];
            const beatId = key.substring(0, 3);
            this.run(sql, [key, beatId, key, route.target_script_id, route.pack_id, 1, true]);
        }
    }

    resolveBranch(choiceCode: string): any | null {
        const sql = `
      SELECT rule_id, target_script_id, target_pack_id
      FROM branch_routing_rules
      WHERE input_choice_code = ? AND is_active = 1
      ORDER BY priority DESC
      LIMIT 1
    `;
        const rows = this.query(sql, [choiceCode]);
        return rows && rows.length ? rows[0] : null;
    }

    logTrace(trigger: string, params: any, ruleId: string, path: string, result: any): void {
        const sql = `
      INSERT INTO logic_trace (trigger_type, input_params, matched_rule_id, decision_path, result_voucher)
      VALUES (?, ?, ?, ?, ?)
    `;
        this.run(sql, [trigger, JSON.stringify(params), ruleId, path, JSON.stringify(result)]);

        void TelemetryReporter.report({
            type: 'LOG',
            name: 'sql_trace',
            status: 'success',
            data: { trigger, params, ruleId, path, result }
        });
    }

    writeJoin(girlId: string, isJoin: boolean): void {
        const sql = `
      INSERT INTO join_flags (girl_id, is_join) VALUES (?, ?)
      ON CONFLICT(girl_id) DO UPDATE SET is_join = excluded.is_join
    `;
        this.run(sql, [girlId, isJoin ? 1 : 0]);
    }

    writeKill(bossId: string, isKill: boolean): void {
        const sql = `
      INSERT INTO kill_flags (boss_id, is_kill) VALUES (?, ?)
      ON CONFLICT(boss_id) DO UPDATE SET is_kill = excluded.is_kill
    `;
        this.run(sql, [bossId, isKill ? 1 : 0]);
    }

    writeClear(scriptId: string, clearS31: boolean, clearS34: boolean = false, clearS35: boolean = false): void {
        const sql = `
      INSERT INTO clear_l1 (script_id, clear_s31, clear_s34, clear_s35) VALUES (?, ?, ?, ?)
      ON CONFLICT(script_id) DO UPDATE SET
        clear_s31 = excluded.clear_s31,
        clear_s34 = excluded.clear_s34,
        clear_s35 = excluded.clear_s35
    `;
        this.run(sql, [scriptId, clearS31 ? 1 : 0, clearS34 ? 1 : 0, clearS35 ? 1 : 0]);
    }

    isSecretAnyR09(): boolean {
        const rows = this.query('SELECT gate_open FROM v_gate_secret_r09 LIMIT 1');
        if (!rows || rows.length === 0) return false;
        const v = rows[0]?.gate_open;
        return Number(v) === 1;
    }
}
