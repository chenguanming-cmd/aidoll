import sqlite3InitModule from '@sqlite.org/sqlite-wasm';
import { TelemetryReporter } from '@/U7_utils/TelemetryReporter';
import sqliteWasmUrl from '@/static/sqlite/sqlite3.wasm?url';
import sqliteSchemaUrl from '@/static/sqlite/schema.sql?url';

export class SqliteAdapter {
    private static instance: SqliteAdapter;
    private db: any = null;
    private isInitialized = false;
    private initPromise: Promise<void> | null = null;
    private ensuredPaySchema = false;
    private ensuredStrategySchema = false;
    private ensuredRhythmSchema = false;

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
                this.db = new sqlite3.oo1.DB(':memory:', 'ct');
                await this.executeSchema();
                this.ensureChatSchemaAndSeed();
                this.ensurePaySchema();
                this.ensureStrategySchemaAndSeed();
                this.ensureRhythmSchemaAndSeed();
                this.isInitialized = true;
            } finally {
                this.initPromise = null;
            }
        })();

        return this.initPromise;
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
      `;
            this.db.exec(schema);
        }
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
