import { ref, watch, computed, onBeforeUnmount } from 'vue';
import { IProps } from './P_6_C_11_inside_Obj';
import { useInternalState } from './P_6_C_11_inside_State';

export function useControl(props: IProps, _emit: any) {
  const { isVisible } = useInternalState();
  let timeoutId: number | null = null;

  const displayValue = computed(() => {
    return props.value > 0 ? `+${props.value}` : `${props.value}`;
  });

  const showThenAutoHide = () => {
    isVisible.value = true;
    if (timeoutId) clearTimeout(timeoutId);
    timeoutId = window.setTimeout(() => {
      isVisible.value = false;
      console.log('[P_6_C_11] hide');
    }, 2000);
    console.log('[P_6_C_11] show');
  };

  watch(
    () => props.value,
    (newValue, oldValue) => {
      console.log('[P_6_C_11] gained: %o → %o', oldValue, newValue);
      // 首次挂载或后续变化，只要非 0 就显示
      if (newValue !== undefined && newValue !== null && newValue !== 0) {
        showThenAutoHide();
      }
    },
    { immediate: true } // ✅ 关键：首次挂载时也触发
  );

  onBeforeUnmount(() => {
    if (timeoutId) clearTimeout(timeoutId);
  });

  return { isVisible, displayValue };
}
