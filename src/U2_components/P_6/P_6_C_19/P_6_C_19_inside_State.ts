import { reactive } from 'vue';

export function useState() {
  // This component is fully controlled by its parent via props (v-model).
  // No internal state is needed.
  return reactive({});
}