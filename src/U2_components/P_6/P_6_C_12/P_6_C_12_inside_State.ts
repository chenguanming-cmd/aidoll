import { ref } from 'vue';

export function useInternalState() {
  const bottomAnchor = ref<HTMLDivElement | null>(null);
  return { bottomAnchor };
}
