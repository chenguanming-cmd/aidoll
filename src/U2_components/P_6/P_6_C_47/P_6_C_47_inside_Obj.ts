export interface IProps {
  /** 层级（覆盖内容之上） */
  zIndex?: number;
  /** boost 持续时长（毫秒），默认 2000（与 C4 保持一致） */
  durationMs?: number;
  /** 数据触发：>0 且变化时触发 */
  triggerValue?: number | null;
  /** 兜底触发：任意变化即触发 */
  pulseTick?: number | string | boolean | null;
  /** 调试：常亮半透明（忽略触发逻辑） */
  debug?: boolean;
}
