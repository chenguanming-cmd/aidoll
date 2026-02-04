// U9_domain/Chat/D6_11.ts
import { RNG, clamp01 } from "./utils";
export const D6_11 = {
  type: "NonMutexDrawsExecuted",
  exec(rng: RNG, form: { nonMutex: { key: string; prob: number }[] }) {
    const hits: string[] = [];
    for (const it of form.nonMutex) {
      if (rng.hit(clamp01(it.prob))) hits.push(it.key);
    }
    return { hits, at: Date.now() };
  }
};