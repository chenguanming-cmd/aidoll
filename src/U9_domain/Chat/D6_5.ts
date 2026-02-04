// U9_domain/Chat/D6_5.ts
export const D6_5 = {
  type: "UnlockStateEvaluated",
  exec(K: number) {
    // 基于 K 简单规则：K<3 不解锁骚话/发图，K>=3 全解锁
    const unlocked = {
      AI_Model_Response: true,
      SaoHua_Response: K >= 3,
      FeiHua_Response: true,
      Personality_Affinity_Passive_Reply: true,
      Interaction_Action: true,
      Send_Picture: K >= 3,
      Active_Chat: true,
      Send_Emoji: K < 3 // 你的规则：高段禁用
    };
    return { unlocked, at: Date.now() };
  }
};