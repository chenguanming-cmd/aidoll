import { reactive, CSSProperties } from 'vue';
import { IProps } from './P_6_C_44_inside_Obj';

export function useComponentStyles(props: IProps) {
  const containerStyle = reactive<CSSProperties>({
    position: 'absolute',
    bottom: '0',
    left: '200',
    width: '440px',
    height: '282px', // Calculated height for grid + padding
    background: 'linear-gradient(180deg, rgba(125,125,125,0.5) 0%,rgba(32,32,32,1) 100%)', // ✅ Changed color
    borderRadius: '30px 30px 0px 0px', // ✅ Added border radius
    boxSizing: 'border-box',
    padding: '30px 25px', // Vertical and Horizontal padding to center the grid
    
    // Grid layout styles
    display: 'grid',
    gridTemplateColumns: 'repeat(7, 39px)', // 7 columns, 39px each
    gridTemplateRows: 'repeat(4, 39px)',    // 4 rows, 39px each
    columnGap: '20px', // Horizontal spacing
    rowGap: '15px',    // Vertical spacing
    zIndex: 4,
  });

  return {
    containerStyle,
  };
}