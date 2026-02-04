// U9_domain/Chat/D6_14.ts
export const D6_14 = {
  type: "MessageComposed",
  exec(materials: { type: string; text?: string }[]) {
    const msgs = materials.map(m => {
      if (m.type === "text") return { kind: "text", text: m.text };
      if (m.type === "emoji") return { kind: "emoji", text: m.text };
      if (m.type === "image") return { kind: "image", url: m.text };
      if (m.type === "action") return { kind: "action", text: m.text };
      return { kind: "text", text: "" };
    });
    return { msgs, at: Date.now() };
  }
};