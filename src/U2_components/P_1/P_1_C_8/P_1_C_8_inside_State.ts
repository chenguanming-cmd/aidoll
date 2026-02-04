import { ref } from 'vue';

export function useState() {
  const isActive = ref(false);

  return {
    isActive,
  };
}