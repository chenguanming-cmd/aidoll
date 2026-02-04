import { computed, CSSProperties } from 'vue';
import { ICardProps } from './P_3_C_38_inside_Obj';

const staticCardStyle: CSSProperties = {
  // border: '1px solid #ebeef5',
  // backgroundColor: '#fff',
  // color: '#303133',
  // borderRadius: '4px',
  overflow: 'hidden',
  // transition: 'box-shadow .3s',
};

const staticHeaderStyle: CSSProperties = {
  padding: '18px 20px',
  borderBottom: '1px solid #ebeef5',
  boxSizing: 'border-box',
};

export function useCardStyles(props: ICardProps) {
  const cardClasses = computed(() => [
    'card',
    props.shadow ? `is-${props.shadow}-shadow` : 'is-always-shadow'
  ]);

  const cardStyle = computed(() => staticCardStyle);
  
  const headerClass = computed(() => ['card-header', props.headerClass]);
  
  const bodyClass = computed(() => ['card-body', props.bodyClass]);
  
  const bodyStyle = computed(() => props.bodyStyle || {});

  return {
    cardClasses,
    cardStyle,
    headerClass,
    bodyClass,
    bodyStyle,
  };
}