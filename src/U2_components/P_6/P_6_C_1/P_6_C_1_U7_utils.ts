import { ref, computed } from 'vue';

interface ContainerProps {
  direction?: 'horizontal' | 'vertical';
}

export function useContainer(props: ContainerProps) {
  const direction = ref(props.direction);

  const isVertical = computed(() => {
    return direction.value === 'vertical';
  });

  return {
    direction,
    isVertical,
  };
}