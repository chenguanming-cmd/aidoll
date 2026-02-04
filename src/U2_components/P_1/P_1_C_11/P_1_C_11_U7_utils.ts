import { computed } from 'vue';

export function useText(props: any) {
  const ns = {
    b: () => 'el-text',
    m: (modifier: string) => (modifier ? `el-text--${modifier}` : ''),
    is: (state: string, condition: boolean) => (condition ? `is-${state}` : ''),
  };

  const textClasses = computed(() =>
    [
      ns.b(),
      ns.m(props.type),
      ns.m(props.size),
      ns.is('truncated', props.truncated),
    ].join(' ')
  );

  return {
    textClasses,
  };
}