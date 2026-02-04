import type { IEmits } from './P_6_C_18_inside_Obj';
import { useState } from './P_6_C_18_inside_State';

/** P_6_C_18 的控制逻辑（按钮行为等） */
export function useControl(emit: IEmits, state: ReturnType<typeof useState>) {
  /** 发送文本消息（空串兜底防御，父级已做禁用判断） */
  const send = () => {
    const text = (state.text.value ?? '').trim();
    console.log('[P_6_C_18_control] send() text =', JSON.stringify(text));
    emit('sendMessage', { text });
    state.text.value = ''; // ✅ 发送后清空
    console.log('[P_6_C_18_control] send() cleared text, now =', JSON.stringify(state.text.value));
  };

  /** 打开菜单 */
  const openMenu = () => {
    console.log('[P_6_C_18_control] openMenu()');
    emit('openMenu');
  };

  /** 打开快捷回复，并解耦抛出 roll-dice 事件 */
  const openQuick = () => {
    console.log('[P_6_C_18_control] openQuick() -> emit openQuickReply + roll-dice');
    emit('openQuickReply'); // 原有行为
    emit('roll-dice');      // 同步触发骰子动画
  };

  return { send, openMenu, openQuick };
}
