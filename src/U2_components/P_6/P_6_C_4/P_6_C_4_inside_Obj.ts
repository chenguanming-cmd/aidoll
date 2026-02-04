export interface IProps {
  affinityPercent: number;
  affinityGained?: number;
  /** 兼容保留；当前 UI 不再使用位移逻辑（忽略该值） */
  topPosition?: string;
  /** 兜底触发 tick（来自父级） */
  pulseTick?: number | string | boolean | null;
}
