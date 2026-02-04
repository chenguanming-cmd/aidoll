// U2_components/P_3/P_3_C_37/P_3_C_37_U4_store.ts
import { computed } from 'vue';
// ✨ 1. 从新的聚合入口导入正确的 UI State Store
import { useS104_UIStateStore } from '@/U4_stores/S_104';

export function useStoryState() {
  // ✨ 2. 实例化正确的 Store
  const uiStateStore = useS104_UIStateStore();

  // ✨ 3. 从正确的 Store 中计算 state
  const isVisible = computed(() => uiStateStore.isBlushingEffectVisible);

  return {
    isVisible,
  };
}