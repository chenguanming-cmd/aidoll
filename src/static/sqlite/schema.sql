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
  SELECT CASE
           WHEN EXISTS (SELECT 1 FROM clear_l1 WHERE clear_s31 = 1 OR clear_s34 = 1 OR clear_s35 = 1)
           THEN 1 ELSE 0
         END AS is_any;

CREATE VIEW IF NOT EXISTS v_gate_secret_r09 AS
  SELECT is_any AS gate_open FROM secret_any_r09;

-- [New] User System Tables
CREATE TABLE IF NOT EXISTS users (
    uid INTEGER PRIMARY KEY AUTOINCREMENT,
    phone_number TEXT UNIQUE NOT NULL,
    nickname TEXT,
    avatar_url TEXT,
    password_hash TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    last_login_at DATETIME
);

CREATE TABLE IF NOT EXISTS sessions (
    session_id TEXT PRIMARY KEY,
    uid INTEGER NOT NULL,
    token TEXT NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    expires_at DATETIME,
    FOREIGN KEY(uid) REFERENCES users(uid)
);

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

CREATE TABLE IF NOT EXISTS story_cmd_history (
  cmd_id INTEGER PRIMARY KEY AUTOINCREMENT, -- FID_SQL_STORY_CMD_001 命令自增主键
  domain TEXT NOT NULL, -- FID_SQL_STORY_CMD_002 命令归属业务域
  cmd_type TEXT NOT NULL, -- FID_SQL_STORY_CMD_003 命令类型字符串
  trace_id TEXT, -- FID_SQL_STORY_CMD_004 链路追踪ID
  session_id TEXT, -- FID_SQL_STORY_CMD_005 会话ID
  payload_json TEXT, -- FID_SQL_STORY_CMD_006 命令参数(JSON字符串)
  status TEXT NOT NULL, -- FID_SQL_STORY_CMD_007 命令执行状态
  wasm_result_json TEXT, -- FID_SQL_STORY_CMD_008 执行结果(JSON字符串)
  error_text TEXT, -- FID_SQL_STORY_CMD_009 错误信息
  effect_applied INTEGER DEFAULT 0, -- FID_SQL_STORY_CMD_010 是否已应用前端效果
  created_at INTEGER, -- FID_SQL_STORY_CMD_011 创建时间戳(ms)
  updated_at INTEGER -- FID_SQL_STORY_CMD_012 更新时间戳(ms)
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
  session_id TEXT PRIMARY KEY, -- FID_SQL_STORY_STATE_001 会话ID
  current_script TEXT, -- FID_SQL_STORY_STATE_002 当前脚本ID
  fsm_state INTEGER, -- FID_SQL_STORY_STATE_003 WASM剧情FSM状态
  player_attr INTEGER, -- FID_SQL_STORY_STATE_004 玩家属性值
  player_gold INTEGER, -- FID_SQL_STORY_STATE_005 玩家金币余额
  last_cmd_id INTEGER, -- FID_SQL_STORY_STATE_006 最后消费的命令ID
  updated_at INTEGER -- FID_SQL_STORY_STATE_007 更新时间戳(ms)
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
