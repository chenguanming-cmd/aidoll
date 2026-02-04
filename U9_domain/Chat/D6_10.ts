// U9_domain/Chat/D6_10.ts
import { RNG } from "./utils";
export const D6_10 = {
  type: "MutexGroupResolved",
  exec(rng: RNG, form: { mutex: { key: string; weight: number }[] }) {
    const pick = rng.pickWeighted(form.mutex.map(x => ({ item: x.key, w: Math.max(0, x.weight) })));
    return { pick: pick ?? null, at: Date.now() };
  }
};