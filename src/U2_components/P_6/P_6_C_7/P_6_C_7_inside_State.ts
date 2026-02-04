import { ref } from 'vue';

export function useInternalState() {
  const isVisible = ref(false);

  return {
    isVisible,
  };
}