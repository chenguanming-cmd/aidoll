import { ref } from 'vue';

export function useState() {
  const isLoading = ref(false);

  return {
    isLoading,
  };
}