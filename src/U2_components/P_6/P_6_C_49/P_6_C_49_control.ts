import { ref, watch, onBeforeUnmount } from 'vue';
import type { IProps } from './P_6_C_49_inside_Obj';

export function useControl(props: IProps) {
  const isActive = ref(false);
  const playKey = ref(0);
  let timer: number | null = null;

  const DURATION = props.durationMs ?? 2000; // 显示 2s

  const play = () => {
    if (timer) { clearTimeout(timer); timer = null; }
    isActive.value = true;
    playKey.value++; // 强制重建节点，重放 CSS 动画
    timer = window.setTimeout(() => { isActive.value = false; timer = null; }, DURATION);
  };

  watch(() => props.triggerTick, () => play());
  onBeforeUnmount(() => { if (timer) clearTimeout(timer); });

  return { isActive, playKey };
}
