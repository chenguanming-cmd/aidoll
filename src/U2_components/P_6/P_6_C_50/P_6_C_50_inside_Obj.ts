export interface IProps {
  /** 触发计数器：每次变化播放一次 */
  triggerTick?: number | string | boolean | null;

  /** 可选：整段可见时长（ms），默认自动估算一个安全值 */
  durationMs?: number;

  /** 每个雨点自身下落时长（ms），默认 1600 */
  dropMs?: number;

  /** 相邻雨点的阶梯延迟（ms），默认 60 */
  staggerMs?: number;

  /** 雨点数量（6~80），默认 28 */
  density?: number;

  /** 自定义字符，默认 ['💖','💋'] */
  emojis?: string[];
}
