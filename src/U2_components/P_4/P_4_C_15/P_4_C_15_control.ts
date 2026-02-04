import { IProps, Emits } from './P_4_C_15_inside_Obj';

export function useControl(props: IProps, emit: Emits) {
  const handleClick = (event: MouseEvent) => {
    if (props.disabled) {
      event.preventDefault();
      return;
    }
    emit('click', event);
  };

  return {
    handleClick,
  };
}