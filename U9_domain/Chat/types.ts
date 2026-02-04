// U9_domain/Chat/types.ts
export type RoleId = "R02";

export interface ProbPoolRow {
  S: number; X: number; M: number; Y: number; Z: number; B: number; E: number;
}
export interface FeedbackRow {
  affinity_range: string;
  K: number;
  AI_Model_Response: string | number;
  SaoHua_Response: string | number;
  FeiHua_Response: string | number;
  Personality_Affinity_Passive_Reply: string | number;
  Interaction_Action: string | number;
  Send_Picture: string | number;
  Active_Chat: string | number;
  Send_Emoji: string | number;
}

export interface Weights {
  AI_Model_Response: number;
  SaoHua_Response: number;
  FeiHua_Response: number;
  Personality_Affinity_Passive_Reply: number;
  Interaction_Action: number;
  Send_Picture: number;
  Active_Chat: number;
  Send_Emoji: number;
}

export interface DrawResult {
  mutex?: "AI_Model_Response" | "SaoHua_Response" | "FeiHua_Response" | "Personality_Affinity_Passive_Reply" | null;
  nonMutex: Array<"Interaction_Action"|"Send_Picture"|"Active_Chat"|"Send_Emoji">;
  weights: Weights;
  K: number;
  poolId: string;
}