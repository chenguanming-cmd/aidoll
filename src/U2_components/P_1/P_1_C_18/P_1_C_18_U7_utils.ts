import { computed } from 'vue';

export function useContainer(props: any) {
  const ns = {
    b: () => 'el-container',
    is: (state: string, condition: boolean) => (condition ? `is-${state}` : ''),
  };

  const isVertical = computed(() => {
    return props.direction === 'vertical';
  });

  const containerClasses = computed(() => {
    return [
      ns.b(),
      ns.is('vertical', isVertical.value)
    ].join(' ');
  });

  return {
    containerClasses,
  };
}