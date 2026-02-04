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

export async function runOnce(convId: string, getAffinity: () => { level: number; value: number }) {
  const aff = D6_2.exec(getAffinity);
  const p = D6_3.exec(aff.level);
  const f = D6_4.exec(aff.value);
  const unlock = D6_5.exec(f.K);
  const pools = D6_6.exec(unlock.unlocked);
  const weights = D6_7.exec(f.K, p.pool, f.feedbackRow);
  const form = D6_8.exec(pools.mutex, pools.nonMutex, weights);
  const { rng } = D6_9.exec();
  const mutex = D6_10.exec(rng, form.form);
  const non = D6_11.exec(rng, form.form);
  const chosen = await D6_13.exec(D6_12.exec(mutex.pick, non.hits).materials);
  const composed = D6_14.exec(chosen.materials);
  const appended = D6_16.exec(convId, composed.msgs);
  return { aff, p, f, unlock, pools, weights, form, mutex, non, chosen, composed, appended };
}