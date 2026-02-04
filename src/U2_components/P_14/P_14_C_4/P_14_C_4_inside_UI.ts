import { reactive, CSSProperties } from 'vue';
import { IProps } from './P_14_C_4_inside_Obj';

export function useComponentStyles(props: IProps) {
  const layoutStyle = reactive<CSSProperties>({
    // REMOVED: position: 'absolute',
    // REMOVED: left: '21px',
    // REMOVED: top: '163px',
    
    // Kept size and z-index for proper display within the flex layout
    width: '70px', // Adjusted size for better fit
    height: '70px',
    zIndex: 2,
    flexShrink: 0, // Prevents the icon from shrinking
  });

  return { layoutStyle };
}