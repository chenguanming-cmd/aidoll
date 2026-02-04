import { computed, CSSProperties, StyleValue } from 'vue';

export interface ICardProps {
  header?: string;
  footer?: string;
  bodyStyle?: StyleValue;
  headerClass?: string;
  bodyClass?: string;
  footerClass?: string;
  shadow?: 'always' | 'hover' | 'never';
}

export function useCard(props: ICardProps) {
  const cardClasses = computed(() => {
    const shadowClass = `is-${props.shadow || 'always'}-shadow`;
    return ['el-card', shadowClass];
  });

  const headerClasses = computed(() => {
      return ['el-card__header', props.headerClass];
  });

  const bodyClasses = computed(() => {
      return ['el-card__body', props.bodyClass];
  });
  
  const footerClasses = computed(() => {
      return ['el-card__footer', props.footerClass];
  });

  return {
    cardClasses,
    headerClasses,
    bodyClasses,
    footerClasses,
  };
}