export interface IProps {
  /** 满格触发（原比例） */
  triggerTick?: number | string | boolean | null;
  /** 未满触发（30%比例） */
  partialTriggerTick?: number | string | boolean | null;
  /** 显示时长（ms），默认 2000 */
  durationMs?: number;

  /** 满格时的缩放，默认 1 */
  fullScale?: number;
  /** 未满时的缩放，默认 0.3 */
  partialScale?: number;
}
