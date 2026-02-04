import { reactive, CSSProperties } from 'vue';
import { IProps } from './P_17_C_8_inside_Obj';

export function useComponentStyles(props: IProps) {
  const containerStyle = reactive<CSSProperties>({
    position: 'relative',
    cursor: 'pointer',
  });

  const iconStyle = reactive<CSSProperties>({
    position: 'absolute',
    left: '58px',
    top: '701px',
    width: '73px',
    height: '45px',
    backgroundColor: 'transparent', // Changed from 'rgba(229,229,229,1)'
    zIndex: 3,
  });

  return { containerStyle, iconStyle };
}