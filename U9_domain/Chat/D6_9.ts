// U9_domain/Chat/D6_9.ts
import { RNG } from "./utils";
export const D6_9 = {
  type: "RngSeedGenerated",
  exec(seed?: number) {
    const s = seed ?? Date.now();
    const rng = new RNG(s);
    return { seed: s, rng, at: Date.now() };
  }
};