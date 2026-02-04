import { computed, reactive, StyleValue } from 'vue';

interface CardUtilProps {
  shadow?: 'always' | 'hover' | 'never';
  bodyStyle?: StyleValue;
  headerClass?: string;
  bodyClass?: string;
  footerClass?: string;
}

export function useCard(props: CardUtilProps) {
  const ns = {
    b: () => 'el-card',
    is: (state: string) => `is-${state}`
  };

  const cardClasses = computed(() => {
    return [
      ns.b(),
      ns.is(`${props.shadow || 'always'}-shadow`)
    ];
  });

  const bodyStyle = computed(() => props.bodyStyle || {});

  return {
    cardClasses,
    bodyStyle,
  };
}