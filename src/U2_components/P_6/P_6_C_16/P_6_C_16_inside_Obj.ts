export interface IProps {
  /** 是否显示（默认 true） */
  visible?: boolean;
  /** 组件层级（默认 3） */
  zIndex?: number;
  /** 点颜色（默认接近白色） */
  color?: string;
  /** 缩放倍数：1 = 10px 基础尺寸，通过 transform 放大/缩小 */
  scale?: number;

  /* 下面是为了兼容你之前在模板上写过的旧 props（不会使用，但保留避免 TS 报错） */
  canvasSize?: number;
  clearColor?: string;
  enableCover?: boolean;
  enableShadow?: boolean;
}
