import { IProps, IEmits } from './P_6_C_22_inside_Obj';

export function useControl(props: IProps, emit: IEmits) {
  const handleClick = () => {
    if (props.disabled) return;
    emit('click');
  };
  return { handleClick };
}
