import { computed, ref, watch, onBeforeUnmount } from 'vue';
import type { IProps } from './P_6_C_8_inside_Obj';

export function useControl(props: IProps, emit: (e: 'gift-full') => void) {
  const giftPercentValue = computed(() => props.giftPercent);
  const giftValueGainedValue = computed(() => props.giftValueGained ?? 0);

  // ✅ 满格事件边沿检测
  const lastPercent = ref<number>(props.giftPercent ?? 0);

  watch(
    () => props.giftPercent,
    (nv, ov) => {
      console.log('[P_6_C_8] giftPercent changed:', ov, '->', nv);
      // 从 <100 刚变到 100 时触发
      if ((ov ?? 0) < 100 && (nv ?? 0) >= 100) {
        console.log('[P_6_C_8] 🎉 gift-full emit!');
        emit('gift-full');
      }
      lastPercent.value = nv ?? 0;
    },
    { immediate: true }
  );

  // “获得值”的 2s 高亮态
  const isBoostActive = ref(false);
  let timer: number | null = null;

  const arm = () => {
    if (timer) window.clearTimeout(timer);
    isBoostActive.value = true;
    timer = window.setTimeout(() => {
      isBoostActive.value = false;
      console.log('[P_6_C_8] boost OFF');
    }, 2000);
    console.log('[P_6_C_8] boost ON for 2s');
  };

  watch(
    () => props.giftValueGained,
    (nv, ov) => {
      console.log('[P_6_C_8] giftValueGained changed:', ov, '->', nv);
      if (nv && nv !== 0) arm();
    }
  );

  onBeforeUnmount(() => {
    if (timer) window.clearTimeout(timer);
  });

  return {
    giftPercentValue,
    giftValueGainedValue,
    isBoostActive,
  };
}
