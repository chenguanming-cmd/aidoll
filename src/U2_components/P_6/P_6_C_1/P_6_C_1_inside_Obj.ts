export interface IProps {
  /** 布局方向（目前未使用，仅占位） */
  direction: 'horizontal' | 'vertical' | string;

  /** 父级传入的人物数据 */
  characterData: {
    name: string;
    level: number;
    affinityPercent: number;
    giftPercent: number;
  };

  /**
   * 位移锚点（父级控制，点击 P_6_C_22 打开快捷回复时改小）
   * 例如：'650px' -> '530px'
   */
  topPosition?: string; // 默认 650px

  /** 过渡时长（毫秒） */
  transitionMs?: number; // 默认 250
}
