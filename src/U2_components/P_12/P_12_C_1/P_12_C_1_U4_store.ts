import { computed } from 'vue';
// 假设全局 user store 路径，根据项目结构可能需要调整
import { useUserStore as usePiniaUserStore } from '@/U4_stores/user';

export function useUserStore() {
  const store = usePiniaUserStore();

  return {
    state: store, // 直接暴露 store 状态供 control 使用
    profile: computed(() => store.profile),
  };
}

export const P_12_C_1_U4_store = {};