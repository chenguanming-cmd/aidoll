import { ref, watch, onBeforeUnmount } from 'vue';
import type { IProps } from './P_6_C_4_inside_Obj';

type EmitFn = (e: 'level-up' | 'affinity-reset') => void;

export function useControl(props: IProps, emit?: EmitFn) {
  const isBoostActive = ref(false);
  let timer: number | null = null;

  const armBoost = () => {
    if (timer) window.clearTimeout(timer);
    isBoostActive.value = true;
    timer = window.setTimeout(() => {
      isBoostActive.value = false;
      console.log('[P_6_C_4] boost OFF');
    }, 2000);
    console.log('[P_6_C_4] boost ON for 2s');
  };

  // 1) 维持原有：affinityGained 触发 2s 高亮
  watch(() => props.affinityGained, (nv, ov) => {
    console.log('[P_6_C_4] affinityGained changed:', ov, '→', nv);
    if (nv && nv !== 0) armBoost();
  });

  // 2) 新增：好感度达 100 时，仅在从 <100 跨到 >=100 的瞬间触发
  watch(() => props.affinityPercent, (nv, ov) => {
    if (nv >= 100 && (ov ?? 0) < 100) {
      console.log('[P_6_C_4] affinity 100 → emit level-up & affinity-reset');
      emit?.('level-up');        // 由父级把 P_6_C_3 的 level++（会自动触发入场动画）
      emit?.('affinity-reset');  // 由父级把好感度清零（重新计算）
    }
  });

  onBeforeUnmount(() => {
    if (timer) {
      window.clearTimeout(timer);
      console.log('[P_6_C_4] unmount: cleared boost timer');
    }
  });

  return { isBoostActive };
}
