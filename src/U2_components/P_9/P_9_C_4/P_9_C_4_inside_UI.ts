import { CSSProperties } from 'vue';
import { IProps } from './P_9_C_4_inside_Obj';

export function useComponentStyles(props: IProps) {
  // Styles are now plain objects, not reactive, for stability
  const containerStyle: CSSProperties = {
    width: '343px',
    height: '100%',
    overflowY: 'auto',
    overflowX: 'hidden',
  };

  const gridStyle: CSSProperties = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))',
    gap: '15px 10px',
    padding: '10px',
  };

  return { containerStyle, gridStyle };
}