// /U2_components/P_6/P_6_C_52/P_6_C_52_inside_UI.ts
import { computed } from 'vue';
import type { IProps } from './P_6_C_52_inside_Obj';

export function useUI(props: IProps) {
  const rootStyle = computed(() => {
    const base: Record<string, string> = {};
    const extra = props.styleOverrides || {};
    for (const k in extra) base[k as any] = String((extra as any)[k]);
    return base;
  });
  return { rootStyle };
}
