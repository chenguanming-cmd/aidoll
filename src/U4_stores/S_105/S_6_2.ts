// U4_stores/S_105/S_6_2.ts
// 面板切换（多面板管理）
export type PanelKey = "chat" | "list" | "detail" | "quick" | "settings";

let current: PanelKey = "chat";

export const S_6_2 = {
  get current() { return current; },
  switchTo(key: PanelKey) { current = key; }
};