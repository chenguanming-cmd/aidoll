// U4_stores/S_105/S_105.ts
// 聊天语料库统一表单（聚合导出）
export * from "./S_6_1";
export * from "./S_6_2";
export * from "./S_6_4";
export * from "./S_6_5";
export * from "./S_13_1";
export * from "./S_14_1";

export type MessageRole = "player" | "npc";
export interface ChatMessage {
  id: string;
  role: MessageRole;
  text?: string;
  emoji?: string;
  imageUrl?: string;
  action?: string;
  createdAt: number;
  meta?: Record<string, any>;
}

export interface Conversation {
  id: string;
  title: string;
  messages: ChatMessage[];
  updatedAt: number;
}