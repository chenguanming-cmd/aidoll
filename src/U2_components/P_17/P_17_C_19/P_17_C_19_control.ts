import { IProps, IEmits } from './P_17_C_19_inside_Obj';

export function useControl(props: IProps, emit: IEmits) {
  // [FID_P17_C19_001]
  const handleClick = (event: MouseEvent) => {
    emit('click', event);
  };

  return {
    handleClick,
  };
}