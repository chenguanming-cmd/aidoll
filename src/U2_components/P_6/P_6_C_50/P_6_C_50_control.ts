import { ref, watch, onBeforeUnmount } from 'vue';
import type { IProps } from './P_6_C_50_inside_Obj';

/** 与 P_6_C_48 相同的简单“显示窗口”控制 */
export function useControl(props: IProps) {
  const isActive = ref(false);
  const playKey = ref(0);
  let timer: number | null = null;

  // 播放窗口时长：建议 ≥ (dropMs + 最大 delay + 少量冗余)
  const DURATION =
    props.durationMs ??
    Math.max((props.dropMs ?? 1600) + (props.staggerMs ?? 60) * (props.density ?? 28), 2200);

  const play = () => {
    if (timer) { clearTimeout(timer); timer = null; }
    isActive.value = true;
    playKey.value++;

    timer = window.setTimeout(() => {
      isActive.value = false;
      timer = null;
    }, DURATION);
  };

  watch(() => props.triggerTick, () => play());

  onBeforeUnmount(() => { if (timer) clearTimeout(timer); });

  return { isActive, playKey };
}
