import { computed, CSSProperties } from 'vue';
import { IProps } from './P_4_C_13_inside_Obj';

export function useComponentStyles(props: IProps) {
  const componentStyle = computed((): CSSProperties => ({
    position: 'absolute',
    left: '45px',
    top: '822px',
    width: '350px',
    height: '55px',
    borderRadius: '15px',
    background: 'linear-gradient(180deg, rgba(0,0,0,0) 0%,rgba(0,0,0,1) 100%)',
    boxShadow: '0px 0px 20px 0px rgba(251,95,202,1)',
    zIndex: 9,
  }));

  return {
    componentStyle,
  };
}