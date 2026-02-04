export interface IProps {
  disabled?: boolean;
  /** 由父层传入当前礼物面板可见状态，用于计算下一状态（可选） */
  giftPanelVisible?: boolean;
}

export interface IEmits {
  /** 请求切换礼物面板显隐 */
  (e: 'toggleGiftPanel', payload: { visible: boolean }): void;
}
