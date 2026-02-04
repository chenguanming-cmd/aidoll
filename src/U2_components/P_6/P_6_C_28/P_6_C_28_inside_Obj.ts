// P_6_C_28_inside_Obj.ts
export interface IProps {
  visible: boolean;
  options: string[];                 // 两个按钮文案
  /** 是否禁用底部两颗按钮（由页面控制，和本地锁定叠加） */
  disabled?: boolean;
  /** 父层把“最新一条消息类型”传入，用于在角色回复后复原按钮 */
  lastMessageType?: 'character' | 'user';
}

export interface IEmits {
  (e: 'sendMessage', payload: { text: string }): void;
  (e: 'close'): void;
}
