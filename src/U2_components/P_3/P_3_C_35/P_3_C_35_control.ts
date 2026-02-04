import { IProps, IEmits } from './P_3_C_35_inside_Obj';

export function useControl(props: IProps, emit: IEmits) {
  const handleClick = () => {
    if (!props.disabled) {
      emit('confirm');
    }
  };

  return {
    handleClick,
  };
}