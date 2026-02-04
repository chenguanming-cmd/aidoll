// U9_domain/Chat/D6_3.ts
// 解析概率池（由 level 选择池 ID）
import poolJson from "../../U8_config/Chat/affinity_probability_pool.json";
export const D6_3 = {
  type: "ProbPoolParamsResolved",
  exec(level: number) {
    const poolId = String(Math.max(1, Math.min(10, level)));
    const pool = (poolJson as any)[poolId];
    return { poolId, pool, at: Date.now() };
  }
};