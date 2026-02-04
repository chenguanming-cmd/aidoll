import { computed, CSSProperties } from 'vue';
import { IProps, IEmits } from './P_15_C_1_inside_Obj';

export function useScrollbar(props: IProps, emit: IEmits) {
  const tag = computed(() => props.tag || 'div');
  
  // [FID_P15_C1_003] Scrollbar UI Configuration
  const scrollbarStyle = computed((): CSSProperties => {
    const style: CSSProperties = {
      overflow: 'auto',
    };
    if (props.height) {
      style.height = typeof props.height === 'number' ? `${props.height}px` : props.height;
    }
    if (props.maxHeight) {
      style.maxHeight = typeof props.maxHeight === 'number' ? `${props.maxHeight}px` : props.maxHeight;
    }
    return style;
  });

  const onScroll = (event: Event) => {
    const target = event.target as HTMLElement;
    emit('scroll', { scrollTop: target.scrollTop, scrollLeft: target.scrollLeft });
  };

  return { tag, scrollbarStyle, onScroll };
}