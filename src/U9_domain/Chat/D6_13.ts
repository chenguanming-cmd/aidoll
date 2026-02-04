// U9_domain/Chat/D6_13.ts
export const D6_13 = {
  type: "AIReplyGenerated",
  async exec(materials: { type: string; text?: string }[]) {
    // 简化：这里只占位，实际调用你的大模型 API
    const idx = materials.findIndex(m => m.type === "ai");
    if (idx >= 0) {
      materials[idx] = { type: "text", text: "（AI）我在听，你继续说。" };
    }
    return { materials, at: Date.now() };
  }
};