// U9_domain/Chat/runOnce.ts
// 把 0-8 步串起来跑一次，供 Store 调用
import { D6_2 } from "./D6_2";
import { D6_3 } from "./D6_3";
import { D6_4 } from "./D6_4";
import { D6_5 } from "./D6_5";
import { D6_6 } from "./D6_6";
import { D6_7 } from "./D6_7";
import { D6_8 } from "./D6_8";
import { D6_9 } from "./D6_9";
import { D6_10 } from "./D6_10";
import { D6_11 } from "./D6_11";
import { D6_12 } from "./D6_12";
import { D6_13 } from "./D6_13";
import { D6_14 } from "./D6_14";
import { D6_16 } from "./D6_16";
import type { CharacterId, PrngAlgorithmDetails, ProbPoolRow, T_1_0_1, T_2_0_1, Weights } from "./types";
import { resolveFeedbackByRoleId } from "./engine";
import { canonicalJson, verifyHmacSha256Base64Url } from "./utils";

type RunOnceOptions = {
  prng_algorithm_details?: PrngAlgorithmDetails;
  prng_hmac_key?: string;
};

export function S_1_T_1_0_0(characterId: CharacterId, playerAffectionLevel: number): T_1_0_1 {
  void characterId;
  const { pool } = D6_3.exec(playerAffectionLevel);
  const p = pool as ProbPoolRow;
  return {
    T_1_0_1_A1: p.S,
    T_1_0_1_A2: p.X,
    T_1_0_1_A3: p.M,
    T_1_0_1_A4: p.Y,
    T_1_0_1_A5: p.Z,
    T_1_0_1_A6: p.B,
    T_1_0_1_A7: p.E,
  };
}

export function S_1_T_2_0_0(characterId: CharacterId, playerAffectionValue: number): T_2_0_1 {
  const row = resolveFeedbackByRoleId(characterId, playerAffectionValue);
  return { T_2_0_1_A1: row.K };
}

export const D_1_0 = {
  D_1_1(characterId: CharacterId, playerAffectionLevel: number) {
    return S_1_T_1_0_0(characterId, playerAffectionLevel);
  },
  D_1_2(characterId: CharacterId, playerAffectionValue: number) {
    return S_1_T_2_0_0(characterId, playerAffectionValue);
  },
};

function readPrngDetailsFromGlobal(): PrngAlgorithmDetails | undefined {
  const d = (globalThis as any)?.__AIDOLL_PRNG_ALGORITHM_DETAILS__;
  if (!d || typeof d !== "object") return undefined;
  return d as PrngAlgorithmDetails;
}

function stripSignatureFields(details: PrngAlgorithmDetails): Record<string, any> {
  const out: Record<string, any> = { ...details };
  delete out.signature;
  delete out.hmac_signature;
  return out;
}

async function resolveSeed(opts?: RunOnceOptions): Promise<{ seed: number; verified: boolean; signatureUsed: boolean }> {
  const details = opts?.prng_algorithm_details ?? readPrngDetailsFromGlobal();
  const signature = String(details?.signature ?? details?.hmac_signature ?? "");
  const signatureUsed = signature.trim().length > 0;
  const fallbackSeed = Date.now() >>> 0;
  const providedSeed = Number((details as any)?.seed);
  const seedWhenVerified = Number.isFinite(providedSeed) ? (providedSeed >>> 0) : fallbackSeed;

  if (!details) return { seed: fallbackSeed, verified: false, signatureUsed: false };
  if (!signatureUsed) return { seed: fallbackSeed, verified: false, signatureUsed: false };

  const key = String(opts?.prng_hmac_key ?? (globalThis as any)?.__AIDOLL_PRNG_HMAC_KEY__ ?? "");
  if (!key) return { seed: fallbackSeed, verified: false, signatureUsed: true };

  try {
    const msg = canonicalJson(stripSignatureFields(details));
    const ok = await verifyHmacSha256Base64Url(key, msg, signature);
    return { seed: ok ? seedWhenVerified : fallbackSeed, verified: ok, signatureUsed: true };
  } catch {
    return { seed: fallbackSeed, verified: false, signatureUsed: true };
  }
}

export function buildLocalWeightMap(roleId: string, level: number, affinityValue: number): {
  roleId: string;
  level: number;
  affinityValue: number;
  poolId: string;
  K: number;
  weights: Weights;
  unlocked: Record<string, boolean>;
  form: { mutex: { key: string; weight: number }[]; nonMutex: { key: string; prob: number }[] };
} {
  const p = D6_3.exec(level);
  const kvo = D_1_0.D_1_2(roleId, affinityValue);
  const K = kvo.T_2_0_1_A1;
  const f = D6_4.exec(roleId, affinityValue);
  const unlock = D6_5.exec(K);
  const pools = D6_6.exec(unlock.unlocked);
  const weights = D6_7.exec(K, p.pool, f.feedbackRow);
  const form = D6_8.exec(pools.mutex, pools.nonMutex, weights).form;
  return { roleId, level, affinityValue, poolId: p.poolId, K, weights, unlocked: unlock.unlocked, form };
}

export async function runOnce(convId: string, getAffinity: () => { level: number; value: number }, opts?: RunOnceOptions) {
  const aff = D6_2.exec(getAffinity);
  const p = D6_3.exec(aff.level);
  const f = D6_4.exec(convId, aff.value);
  const unlock = D6_5.exec(f.K);
  const pools = D6_6.exec(unlock.unlocked);
  const weights = D6_7.exec(f.K, p.pool, f.feedbackRow);
  const form = D6_8.exec(pools.mutex, pools.nonMutex, weights);
  const prng = await resolveSeed(opts);
  const { rng } = D6_9.exec(prng.seed);
  const mutex = D6_10.exec(rng, form.form);
  const non = D6_11.exec(rng, form.form);
  const chosen = await D6_13.exec(D6_12.exec(rng, convId, mutex.pick, non.hits).materials);
  const composed = D6_14.exec(chosen.materials);
  const appended = D6_16.exec(convId, composed.msgs);
  return { aff, p, f, unlock, pools, weights, form, prng, mutex, non, chosen, composed, appended };
}
