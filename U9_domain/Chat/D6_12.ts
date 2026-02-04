// U9_domain/Chat/D6_12.ts
// 选择素材：按约定式命名读取 R02 语料
import baseB from "../../U8_config/Chat/R02/R02_Chat01.json";  // B
import saoS from "../../U8_config/Chat/R02/R02_Chat02.json";   // S
import feiX from "../../U8_config/Chat/R02/R02_Chat03.json";   // X
import activeY from "../../U8_config/Chat/R02/R02_Chat04.json";// 进入房间时可用的主动语
import passiveZ from "../../U8_config/Chat/R02/R02_Chat05.json";// Z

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
function pick<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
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
  exec(mutexPick: string | null, nonMutex: string[]) {
    const texts: { type: "text" | "image" | "emoji" | "action"; text?: string }[] = [];

    // 互斥：四选一（由 D6_10 的加权选择决定）
    if (mutexPick === "AI_Model_Response") {
      // ✅ 按你的要求：走 B 语料（R02_Chat01）
      const arr = normList(baseB);
      if (arr.length) texts.push({ type: "text", text: pick(arr) });
    }
    if (mutexPick === "SaoHua_Response") {
      const arr = normList(saoS);
      if (arr.length) texts.push({ type: "text", text: pick(arr) });
    }
    if (mutexPick === "FeiHua_Response") {
      const arr = normList(feiX);
      if (arr.length) texts.push({ type: "text", text: pick(arr) });
    }
    if (mutexPick === "Personality_Affinity_Passive_Reply") {
      const arr = normList(passiveZ);
      if (arr.length) texts.push({ type: "text", text: pick(arr) });
    }

    // 非互斥：可多选（由 D6_11 的独立命中决定）
    for (const k of nonMutex) {
      if (k === "Active_Chat") {
        const arr = normList(activeY);
        if (arr.length) texts.push({ type: "text", text: pick(arr) });
      }
      if (k === "Send_Picture") {
        // ✅ 随机一张礼物/图片
        if (PICTURE_POOL.length) texts.push({ type: "image", text: pick(PICTURE_POOL) });
      }
      if (k === "Send_Emoji") {
        // ✅ 随机一张 emoji PNG（作为图片发送，更利于统一渲染）
        if (EMOJI_POOL.length) texts.push({ type: "image", text: pick(EMOJI_POOL) });
      }
      if (k === "Interaction_Action") {
        texts.push({ type: "action", text: "轻抚她的脸颊" });
      }
    }

    return { materials: texts, at: Date.now() };
  }
};
