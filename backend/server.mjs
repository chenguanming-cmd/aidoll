import http from "node:http";
import { URL } from "node:url";
import { randomBytes, createHash, createHmac, timingSafeEqual } from "node:crypto";
import { mkdir, readFile, writeFile, appendFile } from "node:fs/promises";
import path from "node:path";

const PORT = Number(process.env.AIDOLL_BACKEND_PORT || 8787);
const HOST = String(process.env.AIDOLL_BACKEND_HOST || "127.0.0.1");
const DATA_DIR = path.resolve(process.cwd(), "backend_data");
const PLAYER_STATE_PATH = path.join(DATA_DIR, "player_state.json");
const DECISION_LOG_PATH = path.join(DATA_DIR, "decision_logs.jsonl");
const CLIENT_LOG_PATH = path.join(DATA_DIR, "client_selection_logs.jsonl");

const TRUE_GACHA_PROB = 0.02;
const TRUE_GACHA_REWARD_POOL = [
  { itemId: "Award_01", itemType: "标记", itemName: "标记：尊重候选", amount: 1 },
  { itemId: "Award_02", itemType: "碎片", itemName: "线索碎片：野心", amount: 1 },
  { itemId: "Award_07", itemType: "SSR加成", itemName: "临时加成：SSR窗口", amount: 1 },
];

const SERVER_SECRET = String(process.env.AIDOLL_BACKEND_SECRET || base64UrlEncode(randomBytes(32)));
const PROB_SCALE = 1_000_000;

function base64UrlEncode(buf) {
  return Buffer.from(buf)
    .toString("base64")
    .replace(/=/g, "")
    .replace(/\+/g, "-")
    .replace(/\//g, "_");
}

function sha256Hex(text) {
  return createHash("sha256").update(text).digest("hex");
}

function hmacBase64Url(secret, text) {
  const mac = createHmac("sha256", secret).update(text).digest();
  return base64UrlEncode(mac);
}

function timingSafeEqualString(a, b) {
  const aa = Buffer.from(String(a ?? ""), "utf8");
  const bb = Buffer.from(String(b ?? ""), "utf8");
  if (aa.length !== bb.length) return false;
  return timingSafeEqual(aa, bb);
}

function stableStringify(value) {
  if (value === null) return "null";
  const t = typeof value;
  if (t === "number") return Number.isFinite(value) ? String(value) : "0";
  if (t === "boolean") return value ? "true" : "false";
  if (t === "string") return JSON.stringify(value);
  if (Array.isArray(value)) return `[${value.map(stableStringify).join(",")}]`;
  if (t === "object") {
    const keys = Object.keys(value).sort();
    const body = keys.map(k => `${JSON.stringify(k)}:${stableStringify(value[k])}`).join(",");
    return `{${body}}`;
  }
  return JSON.stringify(String(value));
}

async function ensureDataDir() {
  await mkdir(DATA_DIR, { recursive: true });
}

async function readJsonFile(filePath, fallbackValue) {
  try {
    const txt = await readFile(filePath, "utf8");
    return JSON.parse(txt);
  } catch {
    return fallbackValue;
  }
}

async function writeJsonFile(filePath, data) {
  await ensureDataDir();
  await writeFile(filePath, JSON.stringify(data, null, 2), "utf8");
}

async function appendJsonl(filePath, obj) {
  await ensureDataDir();
  await appendFile(filePath, JSON.stringify(obj) + "\n", "utf8");
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    let buf = "";
    req.on("data", chunk => {
      buf += chunk;
      if (buf.length > 2_000_000) {
        reject(new Error("payload too large"));
        req.destroy();
      }
    });
    req.on("end", () => resolve(buf));
    req.on("error", reject);
  });
}

function sendJson(res, code, data) {
  const body = JSON.stringify(data);
  res.writeHead(code, {
    "Content-Type": "application/json; charset=utf-8",
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Headers": "Content-Type, Authorization, Cfg-Ver",
    "Access-Control-Allow-Methods": "GET,POST,OPTIONS",
  });
  res.end(body);
}

function sendText(res, code, text) {
  res.writeHead(code, {
    "Content-Type": "text/plain; charset=utf-8",
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Headers": "Content-Type, Authorization, Cfg-Ver",
    "Access-Control-Allow-Methods": "GET,POST,OPTIONS",
  });
  res.end(text);
}

function clamp(n, min, max) {
  return Math.max(min, Math.min(max, n));
}

function parseAffinityRange(rangeText) {
  const s = String(rangeText || "").trim();
  const parts = s.split("-").map(x => Number(x.trim()));
  if (parts.length !== 2 || !Number.isFinite(parts[0]) || !Number.isFinite(parts[1])) return null;
  const a = Math.min(parts[0], parts[1]);
  const b = Math.max(parts[0], parts[1]);
  return { a, b };
}

function evalFormula(expr, vars) {
  if (typeof expr === "number") return expr;
  const sanitized = String(expr || "")
    .replace(/\s+/g, "")
    .replace(/[−–—]/g, "-")
    .replace(/[×✕]/g, "*")
    .replace(/[÷]/g, "/")
    .replace(/[（]/g, "(")
    .replace(/[）]/g, ")");
  if (!sanitized || sanitized === "0") return 0;
  if (!/^[0-9+\-*/().KSMXYZBE]*$/.test(sanitized)) {
    throw new Error("Illegal formula: " + expr);
  }
  const rep = sanitized
    .replace(/K/g, String(vars.K))
    .replace(/S/g, String(vars.S))
    .replace(/X/g, String(vars.X))
    .replace(/M/g, String(vars.M))
    .replace(/Y/g, String(vars.Y))
    .replace(/Z/g, String(vars.Z))
    .replace(/B/g, String(vars.B))
    .replace(/E/g, String(vars.E));
  const val = Function(`"use strict"; return (${rep});`)();
  return Number.isFinite(val) ? Number(val) : 0;
}

function computeWeights({ K, pool, row }) {
  const vars = { K, ...pool };
  return {
    AI_Model_Response: evalFormula(row.AI_Model_Response, vars),
    SaoHua_Response: evalFormula(row.SaoHua_Response, vars),
    FeiHua_Response: evalFormula(row.FeiHua_Response, vars),
    Personality_Affinity_Passive_Reply: evalFormula(row.Personality_Affinity_Passive_Reply, vars),
    Interaction_Action: evalFormula(row.Interaction_Action, vars),
    Send_Picture: evalFormula(row.Send_Picture, vars),
    Active_Chat: evalFormula(row.Active_Chat, vars),
    Send_Emoji: evalFormula(row.Send_Emoji, vars),
  };
}

function computeUnlockStatus(K) {
  return {
    AI_Model_Response: true,
    SaoHua_Response: K >= 3,
    FeiHua_Response: true,
    Personality_Affinity_Passive_Reply: true,
    Interaction_Action: true,
    Send_Picture: K >= 3,
    Active_Chat: true,
    Send_Emoji: K < 3,
  };
}

function resolveFeedbackKey(feedbackTable, characterId) {
  const cid = String(characterId || "").trim();
  if (cid && feedbackTable[cid]) return cid;
  const map = { R02: "R02" };
  const mapped = map[cid];
  if (mapped && feedbackTable[mapped]) return mapped;
  const keys = Object.keys(feedbackTable || {});
  return keys[0] || "R02";
}

function resolveFeedbackRow(feedbackTable, characterId, affinityValue) {
  const key = resolveFeedbackKey(feedbackTable, characterId);
  const rows = Array.isArray(feedbackTable[key]) ? feedbackTable[key] : [];
  const val = Number(affinityValue);
  const found = rows.find(r => {
    const parsed = parseAffinityRange(r?.affinity_range);
    if (!parsed) return false;
    return val >= parsed.a && val <= parsed.b;
  });
  if (!found) {
    const ranges = rows
      .map(r => ({ range: parseAffinityRange(r?.affinity_range), row: r }))
      .filter(x => x.range);
    if (!ranges.length) throw new Error("No feedback table rows");
    const minA = Math.min(...ranges.map(x => x.range.a));
    const maxB = Math.max(...ranges.map(x => x.range.b));
    const clamped = clamp(val, minA, maxB);
    return resolveFeedbackRow(feedbackTable, characterId, clamped);
  }
  return { roleKey: key, row: found };
}

function resolveProbPool(probPool, level) {
  const id = String(clamp(Number(level) || 1, 1, 10));
  const pool = probPool[id];
  if (!pool) throw new Error("Unknown poolId=" + id);
  return { poolId: id, pool };
}

function toProbInt01(x) {
  const n = Number(x);
  if (!Number.isFinite(n)) return 0;
  return clamp(Math.round(clamp(n, 0, 1) * PROB_SCALE), 0, PROB_SCALE);
}

function toWeightInt(x) {
  const n = Number(x);
  if (!Number.isFinite(n)) return 0;
  return Math.max(0, Math.round(n * PROB_SCALE));
}

function buildDrawForm(weights, unlocked) {
  const mutexOrder = [
    "AI_Model_Response",
    "SaoHua_Response",
    "FeiHua_Response",
    "Personality_Affinity_Passive_Reply",
  ];
  const nonMutexOrder = ["Interaction_Action", "Send_Picture", "Active_Chat", "Send_Emoji"];

  const mutex = mutexOrder
    .filter(k => unlocked[k])
    .map(k => ({ key: k, weight: toWeightInt(weights[k]) }))
    .filter(x => x.weight > 0);

  const nonMutex = nonMutexOrder
    .filter(k => unlocked[k])
    .map(k => ({ key: k, prob: toProbInt01(weights[k]) }))
    .filter(x => x.prob > 0);

  mutex.sort((a, b) => a.key.localeCompare(b.key));
  nonMutex.sort((a, b) => a.key.localeCompare(b.key));
  return { scale: PROB_SCALE, mutex, nonMutex };
}

class XorShift32 {
  constructor(seed) {
    this.seed = (Number(seed) >>> 0) || 1;
  }
  nextFloat01() {
    let x = this.seed;
    x ^= x << 13;
    x ^= x >>> 17;
    x ^= x << 5;
    this.seed = x >>> 0;
    return (this.seed % 1_000_000) / 1_000_000;
  }
  pickWeighted(items) {
    const sum = items.reduce((s, it) => s + Math.max(0, Number(it.weight) || 0), 0);
    if (sum <= 0) return null;
    let r = this.nextFloat01() * sum;
    for (const it of items) {
      r -= Math.max(0, Number(it.weight) || 0);
      if (r <= 0) return it.key;
    }
    return items[items.length - 1]?.key ?? null;
  }
  hit(probInt01) {
    const p = clamp(Number(probInt01) || 0, 0, PROB_SCALE) / PROB_SCALE;
    return this.nextFloat01() < p;
  }
}

function computeExpectedSelection(seedForClient, drawFormForClient) {
  const rng = new XorShift32(seedForClient >>> 0);
  const mutexPick = rng.pickWeighted(drawFormForClient.mutex);
  const nonHits = [];
  for (const it of drawFormForClient.nonMutex) {
    if (rng.hit(it.prob)) nonHits.push(it.key);
  }
  const prngCallCount = 1 + (Array.isArray(drawFormForClient.nonMutex) ? drawFormForClient.nonMutex.length : 0);
  return { mutexPick, nonHits, prngCallCount };
}

function buildLogToken(claims) {
  const msg = stableStringify(claims);
  return hmacBase64Url(SERVER_SECRET, msg);
}

function verifyLogToken(token, claims) {
  const expected = buildLogToken(claims);
  return timingSafeEqualString(token, expected);
}

async function main() {
  const configDir = path.resolve(process.cwd(), "src", "U8_config", "Chat");
  const feedbackTable = await readJsonFile(path.join(configDir, "affinity_feedback_table.json"), {});
  const probPool = await readJsonFile(path.join(configDir, "affinity_probability_pool.json"), {});

  const playerStateDb = await readJsonFile(PLAYER_STATE_PATH, {});
  const lastDecisionByKey = new Map();

  function stateKey(userId, characterId) {
    return `${String(userId || "").trim()}::${String(characterId || "").trim()}`;
  }

  function getOrInitPlayerState(userId, characterId) {
    const key = stateKey(userId, characterId);
    const st = playerStateDb[key];
    if (st && typeof st === "object") return st;
    const fresh = {
      userId,
      characterId,
      affectionValue: 0,
      affectionLevel: 1,
      inventory: [],
      updatedAt: Date.now(),
    };
    playerStateDb[key] = fresh;
    return fresh;
  }

  function recomputeLevelFromValue(value) {
    const v = clamp(Number(value) || 0, 0, 100);
    return clamp(Math.floor(v / 10) + 1, 1, 10);
  }

  async function persistPlayerState() {
    await writeJsonFile(PLAYER_STATE_PATH, playerStateDb);
  }

  function computeTrueGacha(seed, userId, characterId) {
    const rng = new XorShift32(seed ^ 0x9e3779b9);
    const triggered = rng.nextFloat01() < TRUE_GACHA_PROB;
    if (!triggered) return { triggered: false, reward: null };
    const idx = Math.floor(rng.nextFloat01() * TRUE_GACHA_REWARD_POOL.length);
    const picked = TRUE_GACHA_REWARD_POOL[clamp(idx, 0, TRUE_GACHA_REWARD_POOL.length - 1)];
    const chainId = base64UrlEncode(randomBytes(12));
    return {
      triggered: true,
      reward: {
        ...picked,
        chain_of_custody_id: chainId,
      },
    };
  }

  async function handleChatInteract(payload, cfgVerHeader) {
    const userId = String(payload?.userId || "").trim();
    const characterId = String(payload?.characterId || "").trim();
    const userTextMessage = String(payload?.userTextMessage || "");
    if (!userId || !characterId) {
      return { ok: false, code: 400, data: { error: "userId/characterId required" } };
    }

    const st = getOrInitPlayerState(userId, characterId);
    if (!Array.isArray(st.inventory)) st.inventory = [];
    const seedForClient = randomBytes(4).readUInt32BE(0) >>> 0;
    const decisionId = base64UrlEncode(randomBytes(12));

    const { poolId, pool } = resolveProbPool(probPool, st.affectionLevel);
    const { roleKey, row } = resolveFeedbackRow(feedbackTable, characterId, st.affectionValue);
    const K = Number(row.K) || 0;
    const weights = computeWeights({ K, pool, row });
    const unlocked = computeUnlockStatus(K);
    const drawFormForClient = buildDrawForm(weights, unlocked);
    const weightMapHashForClient = sha256Hex(stableStringify(drawFormForClient));

    const tokenClaims = {
      userId,
      characterId,
      seedForClient,
      weightMapHashForClient,
    };
    const log_submission_token = buildLogToken(tokenClaims);

    const trueGacha = computeTrueGacha(seedForClient, userId, characterId);
    const expectedSelection = computeExpectedSelection(seedForClient, drawFormForClient);

    const decision = {
      decisionId,
      at: Date.now(),
      userId,
      characterId,
      userTextMessage,
      cfgVerHeader: String(cfgVerHeader || ""),
      actualConfigVersionUsed: "dev",
      roleKey,
      affectionLevel: st.affectionLevel,
      affectionValue: st.affectionValue,
      poolId,
      K,
      unlocked,
      drawFormForClient,
      seedForClient,
      weightMapHashForClient,
      weightMapHashAlgorithm: "SHA-256",
      expectedSelection,
      trueGachaEventTriggered: trueGacha.triggered,
      trueGachaReward: trueGacha.reward,
      log_submission_token,
    };

    lastDecisionByKey.set(stateKey(userId, characterId), decision);
    await appendJsonl(DECISION_LOG_PATH, { T_6_0_0: decision });

    st.affectionValue = clamp(Number(st.affectionValue) || 0, 0, 100);
    st.affectionValue = clamp(st.affectionValue + 2, 0, 100);
    st.affectionLevel = recomputeLevelFromValue(st.affectionValue);
    if (trueGacha.triggered && trueGacha.reward) {
      st.inventory.push({ at: Date.now(), source: "true_gacha", ...trueGacha.reward });
    }
    st.updatedAt = Date.now();
    await persistPlayerState();

    return {
      ok: true,
      code: 200,
      data: {
        decisionId: decision.decisionId,
        actualConfigVersionUsed: decision.actualConfigVersionUsed,
        seedForClient: decision.seedForClient,
        drawFormForClient: decision.drawFormForClient,
        weightMapHashForClient: decision.weightMapHashForClient,
        weightMapHashAlgorithm: decision.weightMapHashAlgorithm,
        log_submission_token: decision.log_submission_token,
        trueGachaReward: decision.trueGachaReward,
        playerStateAfter: {
          affectionLevel: st.affectionLevel,
          affectionValue: st.affectionValue,
        },
      },
    };
  }

  async function handleClientSelectionLog(payload) {
    const userId = String(payload?.userId || "").trim();
    const characterId = String(payload?.characterId || "").trim();
    const seedForClient = Number(payload?.seedForClient);
    const weightMapHashForClient = String(payload?.weightMapHashForClient || "");
    const token = String(payload?.log_submission_token || "");

    if (!userId || !characterId || !Number.isFinite(seedForClient) || !weightMapHashForClient || !token) {
      return { ok: false, code: 400, data: { error: "missing fields" } };
    }

    const claims = { userId, characterId, seedForClient: seedForClient >>> 0, weightMapHashForClient };
    const tokenOk = verifyLogToken(token, claims);

    const key = stateKey(userId, characterId);
    const last = lastDecisionByKey.get(key);
    const decisionOk = !!last && last.seedForClient === (seedForClient >>> 0) && last.weightMapHashForClient === weightMapHashForClient;

    let expected = null;
    if (decisionOk) {
      expected = computeExpectedSelection(seedForClient >>> 0, last.drawFormForClient);
    }

    const reported = {
      selectedMutex: payload?.selectedMutex ?? null,
      selectedNonMutex: Array.isArray(payload?.selectedNonMutex) ? payload.selectedNonMutex : null,
      selectedItemKey: payload?.selectedItemKey ?? null,
      prngCallCount: payload?.prngCallCount ?? null,
    };

    const normalizeKeyList = list => {
      if (!Array.isArray(list)) return null;
      const out = [];
      for (const x of list) {
        const s = String(x ?? "").trim();
        if (s) out.push(s);
      }
      out.sort();
      const uniq = [];
      for (const s of out) {
        if (!uniq.length || uniq[uniq.length - 1] !== s) uniq.push(s);
      }
      return uniq;
    };

    const expectedNon = expected ? normalizeKeyList(expected.nonHits) : null;
    const reportedNon = normalizeKeyList(reported.selectedNonMutex);
    const nonOk =
      expectedNon && reportedNon
        ? expectedNon.length === reportedNon.length && expectedNon.every((v, i) => v === reportedNon[i])
        : expectedNon || reportedNon
          ? false
          : null;

    const mutexOk =
      expected && reported.selectedMutex !== null && reported.selectedMutex !== undefined
        ? String(reported.selectedMutex) === String(expected.mutexPick)
        : null;

    const prngOk =
      expected && Number.isFinite(Number(reported.prngCallCount))
        ? Number(reported.prngCallCount) === Number(expected.prngCallCount)
        : null;

    const itemKeyOk =
      expected && reported.selectedItemKey
        ? String(reported.selectedItemKey) === String(expected.mutexPick) ||
          (Array.isArray(expectedNon) && expectedNon.includes(String(reported.selectedItemKey)))
        : null;

    const verify = {
      tokenOk,
      decisionOk,
      selectionOk: expected ? mutexOk === true && (nonOk === true || nonOk === null) : null,
      mutexOk,
      nonMutexOk: nonOk,
      prngCallCountOk: prngOk,
      selectedItemKeyOk: itemKeyOk,
    };

    await appendJsonl(CLIENT_LOG_PATH, {
      at: Date.now(),
      userId,
      characterId,
      decisionId: last?.decisionId ?? null,
      seedForClient: seedForClient >>> 0,
      weightMapHashForClient,
      reported,
      expected,
      verify,
    });

    return { ok: true, code: 200, data: { verify } };
  }

  const server = http.createServer(async (req, res) => {
    try {
      const url = new URL(req.url || "/", `http://${req.headers.host || "localhost"}`);
      const pathname = url.pathname;

      if (req.method === "OPTIONS") {
        sendText(res, 204, "");
        return;
      }

      if (req.method === "GET" && pathname === "/health") {
        sendJson(res, 200, { ok: true, service: "aidoll-backend", time: Date.now() });
        return;
      }

      if (req.method === "POST" && pathname === "/chat/interact") {
        const raw = await readBody(req);
        const body = raw ? JSON.parse(raw) : {};
        const cfgVer = req.headers["cfg-ver"];
        const out = await handleChatInteract(body, cfgVer);
        sendJson(res, out.code, out.data);
        return;
      }

      if (req.method === "POST" && pathname === "/chat/log_client_selection") {
        const raw = await readBody(req);
        const body = raw ? JSON.parse(raw) : {};
        const out = await handleClientSelectionLog(body);
        sendJson(res, out.code, out.data);
        return;
      }

      sendJson(res, 404, { error: "not found" });
    } catch (e) {
      sendJson(res, 500, { error: String(e?.message || e) });
    }
  });

  server.listen(PORT, HOST, () => {
    // eslint-disable-next-line no-console
    console.log(`[aidoll-backend] listening on http://${HOST}:${PORT}`);
  });
}

main().catch(e => {
  // eslint-disable-next-line no-console
  console.error(e);
  process.exit(1);
});
