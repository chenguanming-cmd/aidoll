export interface ToastDropItem {
  id: string;      // 对应 options_config 中的 key
  text: string;    // 实际显示的中文名称
  count: number;   // 数量
}

export interface IProps {
  // 此组件主要通过全局状态驱动，暂不需要 Props
  // 预留接口以防未来扩展位置控制
  topOffset?: string;
  leftOffset?: string;
}