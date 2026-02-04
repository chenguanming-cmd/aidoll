// 事件与入参定义 —— P_6_C_18

export interface IProps {
  /** 父级控制礼物面板显隐（从页面透传到 P_6_C_21） */
  giftPanelVisible?: boolean;
  /** 父级下发的忙碌锁：摇骰期间禁用随机按钮 */
  randomBusy?: boolean;
}

/** 事件签名（接口式重载，避免联合导致的 never 推断） */
export interface IEmits {
  (e: 'sendMessage', payload: { text: string }): void;
  (e: 'openMenu'): void;
  (e: 'openQuickReply'): void;
  (e: 'toggleGiftPanel', payload: { visible: boolean }): void;
  (e: 'roll-dice'): void;
}
