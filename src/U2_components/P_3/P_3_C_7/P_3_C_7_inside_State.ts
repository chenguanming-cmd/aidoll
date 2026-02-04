import { reactive } from 'vue';

export function useComponentState() {
  const state = reactive({});
  return state;
}