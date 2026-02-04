import { computed } from 'vue';

export function useUI() {
  const subComponents = computed(() => [
    { id: 'P_1_C_23', name: '角色聊天按钮' },
    { id: 'P_1_C_24', name: '聊天按钮提示文本' }
  ]);

  return {
    subComponents
  };
}
