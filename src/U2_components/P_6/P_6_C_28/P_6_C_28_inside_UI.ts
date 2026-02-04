import { reactive, CSSProperties } from 'vue';
import { IProps } from './P_6_C_28_inside_Obj';

export function useComponentStyles(props: IProps) {
  const containerStyle = reactive<CSSProperties>({
    position: 'absolute',
    left: '0px',
    bottom: '0px',
	width: '440px',
	height: '228px',
	backgroundColor:'rgba(0,0,0,0.5)',
    zIndex: 4,
  });

  return {
    containerStyle,
  };
}