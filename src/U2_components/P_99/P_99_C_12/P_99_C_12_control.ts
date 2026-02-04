import { IProps, IEmits } from './P_99_C_12_inside_Obj';

export function useControl(props: IProps, emit: IEmits) {
  const handleClick = (evt: MouseEvent) => {
    emit('click', evt);
  };

  return {
    handleClick,
  };
}