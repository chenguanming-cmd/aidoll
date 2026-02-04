import { reactive, CSSProperties } from 'vue';
import { IProps } from './P_6_C_38_inside_Obj';

export function useComponentStyles(props: IProps) {
  const containerStyle = reactive<CSSProperties>({
    position: 'absolute',
    top: '30px', // Position within the gift panel
    left: '0',
    right: '0',
    height: '280px', // The height of the visible, scrollable area
    boxSizing: 'border-box',
    padding: '0 0 20px 0', // Padding at the bottom of the scroll area
    
    // ✅ Use CSS Grid to enforce a 4-column layout
    display: 'grid',
    gridTemplateColumns: 'repeat(4, 80px)', // "一排显示4个" (4 items per row)
    gap: '20px 28px',                       // Vertical (20px) and Horizontal (28px) spacing
    justifyContent: 'center',               // Center the grid horizontally
    overflowY: 'auto',                      // Enable vertical scrolling
    overflowX: 'hidden',                    // Disable horizontal scrolling
  });
  
  // This wrapper is not needed.
  const itemWrapperStyle = reactive<CSSProperties>({});

  return {
    containerStyle,
    itemWrapperStyle,
  };
}