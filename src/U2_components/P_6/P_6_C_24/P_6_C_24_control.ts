import { IProps, IEmits } from './P_6_C_24_inside_Obj';

export function useControl(props: IProps, emit: IEmits) {
  const handleClick = () => {
    if (!props.disabled) {
      emit('click');
    }
  };

  return {
    handleClick,
  };
}