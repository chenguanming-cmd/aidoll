import { computed } from 'vue';

export function useState(props: { isOpen: boolean }) {
  const isMenuOpen = computed(() => props.isOpen);

  return {
    isMenuOpen,
  };
}