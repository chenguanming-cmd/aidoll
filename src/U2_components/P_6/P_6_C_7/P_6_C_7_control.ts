import { ref, watch, computed } from 'vue';
import { IProps } from './P_6_C_7_inside_Obj';
import { useInternalState } from './P_6_C_7_inside_State';

export function useControl(props: IProps, emit: any) {
  const { isVisible } = useInternalState();
  let timeoutId: number | null = null;

  const displayValue = computed(() => {
    return props.value > 0 ? `+${props.value}` : `${props.value}`;
  });

  watch(
    () => props.value,
    (newValue, oldValue) => {
      console.log('[P_6_C_7] gained: %o → %o', oldValue, newValue);
      if (newValue !== undefined && newValue !== null && newValue !== 0) {
        isVisible.value = true;
        console.log('[P_6_C_7] show');

        if (timeoutId) clearTimeout(timeoutId);
        timeoutId = window.setTimeout(() => {
          isVisible.value = false;
          console.log('[P_6_C_7] hide');
        }, 2000);
      }
    },
    { immediate: true }
  );

  return { isVisible, displayValue };
}
