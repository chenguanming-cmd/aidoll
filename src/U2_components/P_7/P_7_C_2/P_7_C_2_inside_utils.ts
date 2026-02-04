import { CSSProperties } from 'vue';
import { IProps } from './P_7_C_2_inside_Obj';

export function useMenuItemStyle(props: IProps) {
  const baseStyle: CSSProperties = {
    left: '0px',
    top: '0px',
    width: '100%',
    height: '20px',
    lineHeight: '20px',
    color: 'rgba(100,100,100,1)',
    fontSize: '14px',
    textAlign: 'center',
    fontFamily: 'PingFangSC-regular',
    cursor: 'pointer',
    boxSizing: 'border-box',
  };

  const selectedStyle: CSSProperties = {
    color: 'rgba(255,255,255,1)',
    fontWeight: 'bold',
  };

  const getMenuItemStyle = (itemId: string | number): CSSProperties => {
    if (props.activeId === itemId) {
      return { ...baseStyle, ...selectedStyle };
    }
    return baseStyle;
  };

  return { getMenuItemStyle };
}