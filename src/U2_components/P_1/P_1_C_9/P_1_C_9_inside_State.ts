import { ref } from 'vue';

export function useState() {
  const hasLoadError = ref(false);

  const setLoadError = (status: boolean) => {
    hasLoadError.value = status;
  };

  return {
    hasLoadError,
    setLoadError,
  };
}