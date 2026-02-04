// U9_domain/Chat/D6_6.ts
export const D6_6 = {
  type: "ChatPoolsAssembled",
  exec(unlocked: Record<string, boolean>) {
    const mutex = ["AI_Model_Response","SaoHua_Response","FeiHua_Response","Personality_Affinity_Passive_Reply"]
      .filter(k => unlocked[k]);
    const nonMutex = ["Interaction_Action","Send_Picture","Active_Chat","Send_Emoji"]
      .filter(k => unlocked[k]);
    return { mutex, nonMutex, at: Date.now() };
  }
};