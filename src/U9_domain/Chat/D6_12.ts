// U9_domain/Chat/D6_12.ts
import type { RNG } from "./utils";

const roleCorpora = import.meta.glob('../../U8_config/Chat/*/*_Chat*.json', {
  eager: true,
  import: 'default',
});

// 素材可能是 ["text", ...] 或 {items:[{text:"..."}, ...]}
function normList(jsonLike: any): string[] {
  if (!jsonLike) return [];
  if (Array.isArray(jsonLike)) {
    return jsonLike.map(x => (typeof x === "string" ? x : x?.text)).filter(Boolean);
  }
  if (Array.isArray(jsonLike.items)) {
    return jsonLike.items
      .map((x: any) => (typeof x === "string" ? x : x?.text ?? x?.content ?? x?.value))
      .filter(Boolean);
  }
  return [];
}
function pickOne<T>(rng: RNG, arr: T[]): T {
  return arr[Math.floor(rng.next() * arr.length)];
}

// 项目静态资源（按你的路径与文件名）
const PICTURE_POOL = [
  "/static/images/P_6_pool/R02 (1).png",
  "/static/images/P_6_pool/R02 (2).png",
  "/static/images/P_6_pool/R02 (3).png",
  "/static/images/P_6_pool/R02 (4).png",
  "/static/images/P_6_pool/R02 (5).png",
];

const EMOJI_POOL = [
  "/static/images/P_6_emoji/R02_EM02.png",
  "/static/images/P_6_emoji/R02_EM03.png",
  "/static/images/P_6_emoji/R02_EM06.png",
  "/static/images/P_6_emoji/R02_EM17.png",
  "/static/images/P_6_emoji/R02_EM21.png",
  "/static/images/P_6_emoji/R02_EM23.png",
];

export const D6_12 = {
  type: "MaterialSelected",
  exec(rng: RNG, roleId: string, mutexPick: string | null, nonMutex: string[]) {
    const texts: { type: "text" | "image" | "emoji" | "action"; text?: string }[] = [];

    const rid = String(roleId || '').trim() || 'R02';
    const fallbackRoleId = 'R02';
    const baseKey = (r: string, n: string) => `../../U8_config/Chat/${r}/${r}_Chat${n}.json`;
    const getCorpus = (n: '01' | '02' | '03' | '04' | '05') => {
      const keyRole = baseKey(rid, n);
      const keyFallback = baseKey(fallbackRoleId, n);
      const overrides = (globalThis as any)?.__AIDOLL_CHAT_CORPUS__ as Record<string, any> | undefined;
      if (overrides && overrides[keyRole]) return overrides[keyRole];
      const fromRole = roleCorpora[baseKey(rid, n)];
      if (fromRole) return fromRole;
      if (overrides && overrides[keyFallback]) return overrides[keyFallback];
      return roleCorpora[baseKey(fallbackRoleId, n)];
    };

    // 互斥：四选一（由 D6_10 的加权选择决定）
    if (mutexPick === "AI_Model_Response") {
      const arr = normList(getCorpus('01'));
      if (arr.length) texts.push({ type: "text", text: pickOne(rng, arr) });
    }
    if (mutexPick === "SaoHua_Response") {
      const arr = normList(getCorpus('02'));
      if (arr.length) texts.push({ type: "text", text: pickOne(rng, arr) });
    }
    if (mutexPick === "FeiHua_Response") {
      const arr = normList(getCorpus('03'));
      if (arr.length) texts.push({ type: "text", text: pickOne(rng, arr) });
    }
    if (mutexPick === "Personality_Affinity_Passive_Reply") {
      const arr = normList(getCorpus('05'));
      if (arr.length) texts.push({ type: "text", text: pickOne(rng, arr) });
    }

    // 非互斥：可多选（由 D6_11 的独立命中决定）
    for (const k of nonMutex) {
      if (k === "Active_Chat") {
        const arr = normList(getCorpus('04'));
        if (arr.length) texts.push({ type: "text", text: pickOne(rng, arr) });
      }
      if (k === "Send_Picture") {
        // ✅ 随机一张礼物/图片
        if (PICTURE_POOL.length) texts.push({ type: "image", text: pickOne(rng, PICTURE_POOL) });
      }
      if (k === "Send_Emoji") {
        // ✅ 随机一张 emoji PNG（作为图片发送，更利于统一渲染）
        if (EMOJI_POOL.length) texts.push({ type: "image", text: pickOne(rng, EMOJI_POOL) });
      }
      if (k === "Interaction_Action") {
        texts.push({ type: "action", text: "轻抚她的脸颊" });
      }
    }

    return { materials: texts, at: Date.now() };
  }
};
