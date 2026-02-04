import { ref } from 'vue';

export function useState() {
  const activeIndex = ref(0);

  return {
    activeIndex,
  };
}