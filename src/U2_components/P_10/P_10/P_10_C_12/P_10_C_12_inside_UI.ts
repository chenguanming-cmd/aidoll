import { reactive, CSSProperties } from 'vue';
import { IProps } from './P_10_C_12_inside_Obj';

export function useComponentStyles(props: IProps) {
  // **FIX**: This style now only handles positioning, placing the tag at the bottom of its parent.
  const componentStyle = reactive<CSSProperties>({
    position: 'absolute',
    left: '0',
    top: '80px',
    width: '100%',
    height: '20px', // Original height
    zIndex: 2,      // Ensure it's on top of the image
  });

  return { componentStyle };
}