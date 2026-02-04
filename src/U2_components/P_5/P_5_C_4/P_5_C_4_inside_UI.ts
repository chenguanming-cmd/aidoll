import { reactive, CSSProperties } from 'vue';
import { IProps } from './P_5_C_4_inside_Obj';

export function useComponentStyles(props: IProps) {
  const componentStyle = reactive<CSSProperties>({
    position: 'absolute',
    left: '45px',
    top: '577px',
    width: '350px',
    height: '66px',
    borderRadius: '15px',
    backgroundColor: 'rgba(146,146,146,0.0)', // Halo should likely be transparent
    boxShadow: '0px 0px 20px 0px rgba(255,255,255,1)',
    zIndex: 5,
    pointerEvents: 'none', // Halo should not be interactive
  });

  return { componentStyle };
}