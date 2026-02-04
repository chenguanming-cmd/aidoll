import { reactive, CSSProperties } from 'vue';
import { IProps } from './P_12_C_9_inside_Obj';

export function useComponentStyles(props: IProps) {
  const componentStyle = reactive<CSSProperties>({
    width: '70px',
    height: '70px',
    borderRadius: '50%',
    border: '2px solid rgba(187,187,187,1)',
    objectFit: 'cover',
    cursor: 'pointer',
  });

  return { componentStyle };
}
