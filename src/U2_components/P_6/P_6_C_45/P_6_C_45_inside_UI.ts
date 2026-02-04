import { reactive, CSSProperties } from 'vue';
import { IProps } from './P_6_C_45_inside_Obj';

export function useComponentStyles(props: IProps) {
  const containerStyle = reactive<CSSProperties>({
    width: '39px',
    height: '39px',
    cursor: props.emojiData ? 'pointer' : 'default', // Make cursor a pointer only if there's data
  });

  return {
    containerStyle,
  };
}