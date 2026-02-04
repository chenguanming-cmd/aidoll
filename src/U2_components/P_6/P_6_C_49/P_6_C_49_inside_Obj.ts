export interface IProps {
  /** 触发计数器：每次变化播放一次 */
  triggerTick?: number | string | boolean | null;
  /** 显示时长（ms），默认 2000 */
  durationMs?: number;
}
