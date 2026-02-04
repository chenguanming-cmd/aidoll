import { computed, CSSProperties } from 'vue';
import { IProps } from './P_16_C_3_inside_Obj';

export function useComponentStyles(props: IProps) {
  const defaultStyle: CSSProperties = {
    position: 'absolute',
    left: '0',
    top: '0',
    width: '95%',
    height: '95%',
    borderRadius: '10px',
    backgroundColor: 'rgba(0,0,0,0.3)',
    border: '1px solid rgba(88,88,88,1)',
    zIndex: 2,
    transition: 'all 0.3s ease',
    boxSizing: 'border-box',
  };

  const selectedStyle: CSSProperties = {
    position: 'absolute',
    left: '0',
    top: '0',
    width: '100%',
    height: '100%',
    borderRadius: '10px',
    background: 'linear-gradient(180deg, rgba(105,0,72,0.5) 0%, rgba(0,0,0,0.5) 100%)',
    border: '1px solid rgba(251,95,202,1)',
    zIndex: 2,
    transition: 'all 0.3s ease',
    boxSizing: 'border-box',
  };

  const dynamicStyle = computed(() => {
    return props.isSelected ? selectedStyle : defaultStyle;
  });

  return { dynamicStyle };
}