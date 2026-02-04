// ============================================================================
// File: src/U2_components/P_10/P_10_C_9/P_10_C_9_inside_UI.ts
// ============================================================================
import { CSSProperties } from 'vue';
import { IProps } from './P_10_C_9_inside_Obj';

export function useComponentStyles(props: IProps) {
  // Styles are now plain objects for stability
  const containerStyle: CSSProperties = {
    position: 'absolute',
    left: '120px',
    top: '173px',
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