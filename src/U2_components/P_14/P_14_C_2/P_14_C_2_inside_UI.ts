import { reactive, CSSProperties } from 'vue';
import { IProps } from './P_14_C_2_inside_Obj';

export function useComponentStyles(props: IProps) {
  const componentStyle = reactive<CSSProperties>({
    // Note: left, top, and zIndex properties are omitted as this component is
    // expected to be placed within a parent's layout flow.
    // Text-align is changed to left for better readability in a standard layout.
    width: '248px',
    height: '23px',
    lineHeight: '23px',
    color: 'rgba(151,151,151,1)',
    fontSize: '16px',
    textAlign: 'right', // Changed from 'left' to 'right'
    fontFamily: 'PingFangSC-regular',
    fontWeight: 'bold',
    whiteSpace: 'nowrap',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
  });

  return { componentStyle };
}