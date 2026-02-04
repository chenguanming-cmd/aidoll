import { ref, watch, onBeforeUnmount } from 'vue';
import type { IProps } from './P_6_C_48_inside_Obj';

export function useControl(props: IProps) {
  const isActive = ref(false);
  const playKey = ref(0);
  let timer: number | null = null;

  const DURATION = props.durationMs ?? 2000; // 2s 显示窗口

  const play = () => {
    // 若正在播放，先清掉旧定时器再重播
    if (timer) {
      clearTimeout(timer);
      timer = null;
    }
    // 保持 isActive=true，靠 key 递增强制重建节点 → 重放动画
    isActive.value = true;
    playKey.value++;

    timer = window.setTimeout(() => {
      isActive.value = false; // 超时隐藏
      timer = null;
    }, DURATION);
  };

  watch(() => props.triggerTick, () => play());

  onBeforeUnmount(() => {
    if (timer) clearTimeout(timer);
  });

  return { isActive, playKey };
}
