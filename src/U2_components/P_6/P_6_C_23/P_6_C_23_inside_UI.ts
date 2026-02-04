import { reactive, CSSProperties } from 'vue';
import { IProps } from './P_6_C_23_inside_Obj';

export function useComponentStyles(props: IProps) {
  const containerStyle = reactive<CSSProperties>({
    position: 'absolute',
    left: '0px',
    top: '847px',
    width: '440px',
    height: '109px',
    backgroundColor: 'rgba(0,0,0,0.5)',
    zIndex: 3,
    display: 'flex',
    justifyContent: 'space-around',
    alignItems: 'center',
  });

  return {
    containerStyle,
  };
}