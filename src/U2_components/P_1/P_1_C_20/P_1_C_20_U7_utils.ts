import { computed } from 'vue';

export function useBadge(props: any) {
  const ns = {
    e: (el: string) => `el-badge__${el}`,
    em: (el: string, modifier: string) => `el-badge__${el}--${modifier}`,
    is: (state: string, condition: boolean) => (condition ? `is-${state}` : ''),
  };

  const badgeClasses = computed(() => {
    return [
      ns.e('content'),
      ns.em('content', props.type),
      ns.is('fixed', true),
      ns.is('dot', props.isDot),
    ].join(' ');
  });

  return {
    badgeClasses,
  };
}