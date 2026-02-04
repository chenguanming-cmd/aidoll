import { ref, computed } from 'vue';

export function useState(props: { visible: boolean }) {
  const isVisible = computed(() => props.visible);
  
  return {
    isVisible,
  };
}