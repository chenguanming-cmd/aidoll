// U9_domain/Chat/D6_7.ts
import type { ProbPoolRow, FeedbackRow, Weights } from "./types";
import { computeWeights } from "./engine";

export const D6_7 = {
  type: "WeightsComputed",
  exec(K: number, pool: ProbPoolRow, row: FeedbackRow): Weights {
    return computeWeights(K, pool, row);
  }
};