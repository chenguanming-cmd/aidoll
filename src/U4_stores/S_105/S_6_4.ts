// U4_stores/S_105/S_6_4.ts
// 快捷回复（常用语）
const quickReplies = new Set<string>([
  "在吗？", "哈哈", "我觉得可以", "等我一下", "这主意不错"
]);

export const S_6_4 = {
  list(): string[] { return Array.from(quickReplies.values()); },
  add(text: string) { if (text?.trim()) quickReplies.add(text.trim()); },
  remove(text: string) { quickReplies.delete(text); }
};