import { computed, onUnmounted, ref, watch } from 'vue';
import { IProps } from './P_99_C_31_inside_Obj';

// Implements the logic from CL_57 (Statistic) library component
export function useStatistic(props: IProps) {
  const formatter = (value: number): string => {
    if (value >= 1000000) {
      return (value / 1000000).toFixed(1).replace(/\.0$/, '') + 'm';
    }
    if (value >= 1000) {
      return (value / 1000).toFixed(1).replace(/\.0$/, '') + 'k';
    }
    return value.toString();
  };

  const displayValue = ref<number>(props.count ?? 0);
  let rafId = 0;

  const cancel = () => {
    if (rafId) cancelAnimationFrame(rafId);
    rafId = 0;
  };

  const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);

  watch(
    () => (props.count ?? 0),
    (next) => {
      const from = Number(displayValue.value ?? 0);
      const to = Number(next ?? 0);
      if (!Number.isFinite(from) || !Number.isFinite(to) || from === to) {
        displayValue.value = Number.isFinite(to) ? to : 0;
        cancel();
        return;
      }

      const start = performance.now();
      const duration = 520;
      cancel();

      const tick = (now: number) => {
        const t = Math.max(0, Math.min(1, (now - start) / duration));
        const k = easeOutCubic(t);
        displayValue.value = Math.round(from + (to - from) * k);
        if (t < 1) rafId = requestAnimationFrame(tick);
        else rafId = 0;
      };

      rafId = requestAnimationFrame(tick);
    },
    { immediate: true }
  );

  onUnmounted(() => cancel());

  const formattedValue = computed(() => {
    const safeValue = Number(displayValue.value ?? 0);
    return formatter(Number.isFinite(safeValue) ? safeValue : 0);
  });

  return {
    formattedValue,
  };
}
