// U9_domain/Chat/engine.ts
import type { ProbPoolRow, FeedbackRow, Weights, DrawResult } from "./types";
import { RNG, evalFormula, clamp01 } from "./utils";

// 1) 载入两张表
// 注意：相对路径从 domain 到 config：../../U8_config/Chat/
import feedbackJson from "../../U8_config/Chat/affinity_feedback_table.json";
import poolJson from "../../U8_config/Chat/affinity_probability_pool.json";

type FeedbackTable = Record<string, FeedbackRow[]>;
const feedbackTable = feedbackJson as unknown as FeedbackTable;
const probPool: Record<string, ProbPoolRow> = poolJson as any;

// 2) 工具：按好感值找到 K 段位
export function resolveFeedbackByAffinity(role: "Scarlett Monroe", affinity: number): FeedbackRow {
  const rows = feedbackTable[role] || [];
  const found = rows.find(r => {
    const [a, b] = r.affinity_range.split("-").map(Number);
    return affinity >= a && affinity <= b;
  });
  if (!found) throw new Error("No feedback row for affinity=" + affinity);
  return found;
}

// 3) 计算权重
export function computeWeights(K: number, pool: ProbPoolRow, row: FeedbackRow): Weights {
  const vars = { K, ...pool } as any;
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

// 4) 抽卡（互斥 + 非互斥）
export function drawOnce(affinity: number, poolId: string, seed = Date.now()): DrawResult {
  const row = resolveFeedbackByAffinity("Scarlett Monroe", affinity);
  const pool = probPool[poolId];
  if (!pool) throw new Error("Unknown pool: " + poolId);

  const weights = computeWeights(row.K, pool, row);
  const rng = new RNG(seed);

  // 互斥组（四选一）
  const mutexPick = rng.pickWeighted([
    { item: "AI_Model_Response" as const, w: Math.max(0, weights.AI_Model_Response) },
    { item: "SaoHua_Response" as const, w: Math.max(0, weights.SaoHua_Response) },
    { item: "FeiHua_Response" as const, w: Math.max(0, weights.FeiHua_Response) },
    { item: "Personality_Affinity_Passive_Reply" as const, w: Math.max(0, weights.Personality_Affinity_Passive_Reply) },
  ]);

  // 非互斥组（各自独立）
  const nonMutex: DrawResult["nonMutex"] = [];
  if (rng.hit(clamp01(weights.Interaction_Action))) nonMutex.push("Interaction_Action");
  if (rng.hit(clamp01(weights.Send_Picture))) nonMutex.push("Send_Picture");
  if (rng.hit(clamp01(weights.Active_Chat))) nonMutex.push("Active_Chat");
  if (rng.hit(clamp01(weights.Send_Emoji))) nonMutex.push("Send_Emoji");

  return { mutex: mutexPick, nonMutex, weights, K: row.K, poolId };
}