import { watch, onBeforeUnmount } from 'vue';
import type { IProps } from './P_6_C_47_inside_Obj';

export function useControl(
  props: IProps,
  state: { isBoostActive: { value: boolean } }
) {
  let timer: number | null = null;

  const arm = () => {
    if (timer) window.clearTimeout(timer);
    state.isBoostActive.value = true;
    const dur = props.durationMs ?? 2000; // 与 C4 保持一致
    timer = window.setTimeout(() => {
      state.isBoostActive.value = false;
      timer = null;
      console.log('[P_6_C_47] boost OFF');
    }, dur);
    console.log('[P_6_C_47] boost ON for', dur, 'ms');
  };

  // 跟 C4 一样：只在值变化且非 0 时触发；初挂载不触发
  watch(
    () => props.triggerValue,
    (nv, ov) => {
      console.log('[P_6_C_47] triggerValue changed:', ov, '→', nv);
      if (nv && nv !== 0) arm();
    },
    { immediate: false }
  );

  // 兜底 tick，只要变化就触发；初挂载不触发
  watch(
    () => props.pulseTick,
    (nv, ov) => {
      console.log('[P_6_C_47] pulseTick changed:', ov, '→', nv);
      if (nv !== ov) arm();
    },
    { immediate: false }
  );

  onBeforeUnmount(() => {
    if (timer) window.clearTimeout(timer);
  });

  return {};
}
