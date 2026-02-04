import { ref, Ref } from 'vue';

export function useState() {
  const internalStateExample: Ref<string> = ref('initial_state');

  return {
    internalStateExample,
  };
}