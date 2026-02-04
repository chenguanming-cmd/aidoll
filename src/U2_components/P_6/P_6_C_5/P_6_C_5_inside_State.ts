import { ref } from 'vue';

export function useState() {
  const internalValue = ref(0);
  return {
    internalValue,
  };
}