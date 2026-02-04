import { reactive, CSSProperties } from 'vue';
import { IProps } from './P_7_C_18_inside_Obj';

export function useComponentStyles(props: IProps) {
  const containerStyle = reactive<CSSProperties>({
    position: 'absolute',
    bottom: 0,
    left: 0,
    width: '100%',
    height: '40px', // Example height
    zIndex: 2,
    background: 'linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(0,0,0,0.7) 100%)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    boxSizing: 'border-box',
    padding: '0 8px',
  });
  const titleStyle = reactive<CSSProperties>({
    color: '#D2B996',
    fontSize: '14px',
    textAlign: 'center',
    width: '100%',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    whiteSpace: 'nowrap',
  });
  return { containerStyle, titleStyle };
}