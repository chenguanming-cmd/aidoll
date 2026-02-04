import { reactive, CSSProperties } from 'vue';
import { IProps } from './P_9_C_7_inside_Obj';

export function useComponentStyles(props: IProps) {
  // **重构**: 定位和尺寸相对于父组件 P_9_C_5
  const componentStyle = reactive<CSSProperties>({
    position: 'absolute',
    left: '0',
    top: '80px',
    width: '100%',
    height: '24px', 
    zIndex: 2, 
  });

  return { componentStyle };
}