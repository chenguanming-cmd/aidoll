// U4_stores/S_105/S_6_1.ts
// 聊天核心（消息收发）

// ✅ 删除：import { v4 as uuid } from "uuid";
import type { ChatMessage, Conversation } from "./S_105";

// 一个安全的 ID 生成函数（优先用 Web Crypto）
const genId = () =>
  (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function")
    ? crypto.randomUUID()
    : Math.random().toString(36).slice(2) + Date.now().toString(36);

// 简单内存态；可替换为 Pinia/Vuex
const conversations = new Map<string, Conversation>();

export const S_6_1 = {
  ensureConv(id: string, title = "会话"): Conversation {
    if (!conversations.has(id)) {
      conversations.set(id, { id, title, messages: [], updatedAt: Date.now() });
    }
    return conversations.get(id)!;
  },

  sendText(convId: string, role: "player" | "npc", text?: string, meta?: any) {
    const conv = this.ensureConv(convId);
    const msg: ChatMessage = {
      id: genId(),            // ✅ 改这里
      role,
      text,
      createdAt: Date.now(),
      meta,
    };
    conv.messages.push(msg);
    conv.updatedAt = Date.now();
    return msg;
  },

  sendEmoji(convId: string, role: "player" | "npc", emoji: string) {
    return this.sendText(convId, role, undefined, { emoji });
  },

  sendImage(convId: string, role: "player" | "npc", imageUrl: string, meta?: any) {
    const conv = this.ensureConv(convId);
    const msg: ChatMessage = {
      id: genId(),            // ✅ 改这里
      role,
      imageUrl,
      createdAt: Date.now(),
      meta,
    } as ChatMessage;
    conv.messages.push(msg);
    conv.updatedAt = Date.now();
    return msg;
  },

  sendAction(convId: string, role: "player" | "npc", action: string) {
    const conv = this.ensureConv(convId);
    const msg: ChatMessage = {
      id: genId(),            // ✅ 改这里
      role,
      action,
      createdAt: Date.now(),
    } as ChatMessage;
    conv.messages.push(msg);
    conv.updatedAt = Date.now();
    return msg;
  },

  getConversation(convId: string) {
    return conversations.get(convId);
  },

  listConversations(): Conversation[] {
    return Array.from(conversations.values()).sort((a, b) => b.updatedAt - a.updatedAt);
  }
};
