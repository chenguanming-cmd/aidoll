import { reactive } from 'vue';

export function useState() {
  // This component does not have its own internal state.
  return reactive({});
}