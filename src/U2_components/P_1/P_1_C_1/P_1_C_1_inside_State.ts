import { ref } from 'vue';

export function useState() {
  const isActive = ref(false);
  const toggle = () => {
    isActive.value = !isActive.value;
  };

  return {
    isActive,
    toggle,
  };
}