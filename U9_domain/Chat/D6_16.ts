// U9_domain/Chat/D6_16.ts
import { S_6_1 } from "../../U4_stores/S_105/S_6_1";
export const D6_16 = {
  type: "ConversationAppended",
  exec(convId: string, msgs: { kind: string; text?: string; url?: string }[]) {
    const pushed: any[] = [];
    for (const m of msgs) {
      if (m.kind === "text") pushed.push(S_6_1.sendText(convId, "npc", m.text!));
      if (m.kind === "emoji") pushed.push(S_6_1.sendEmoji(convId, "npc", m.text!));
      if (m.kind === "image") pushed.push(S_6_1.sendImage(convId, "npc", m.url!));
      if (m.kind === "action") pushed.push(S_6_1.sendAction(convId, "npc", m.text!));
    }
    return { pushed, at: Date.now() };
  }
};