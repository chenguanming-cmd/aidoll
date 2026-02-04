import { reactive, CSSProperties } from 'vue';
import { IProps } from './P_8_C_1_inside_Obj';

export function useComponentStyles(props: IProps) {
  const componentStyle = reactive<CSSProperties>({
    position: 'absolute', // Assuming relative positioning within its parent
    border: 'none', // Removed the border
    backgroundColor: 'transparent', // Set background to transparent
    overflow: 'hidden',
	top:'200px',
	left:'20px',
  });

  return { componentStyle };
}