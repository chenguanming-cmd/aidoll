import { ref, watch } from 'vue';
export interface IState { text: import('vue').Ref<string>; }

export function useState(): IState {
  const text = ref<string>('');
  watch(text, v => console.log('[P_6_C_18] state.text changed ->', JSON.stringify(v)));
  return { text };
}
