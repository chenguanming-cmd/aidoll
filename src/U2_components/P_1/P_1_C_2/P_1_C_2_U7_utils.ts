import { computed } from 'vue';

export function useButton(props: any) {
  const ns = {
    b: () => 'el-button',
    m: (modifier: string) => (modifier ? `el-button--${modifier}` : ''),
    is: (state: string, condition: boolean) => (condition ? `is-${state}` : ''),
  };

  const buttonClasses = computed(() => {
    return [
      ns.b(),
      ns.m(props.type),
      ns.m(props.size),
      ns.is('disabled', props.disabled),
      ns.is('loading', props.loading),
      ns.is('plain', props.plain),
      ns.is('round', props.round),
      ns.is('circle', props.circle),
    ].join(' ');
  });

  return {
    buttonClasses,
  };
}