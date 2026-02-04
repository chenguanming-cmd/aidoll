import { IProps, IEmits } from './P_99_C_11_inside_Obj';

export function useControl(props: IProps, emit: IEmits) {
  const handleClose = () => {
    emit('update:visible', false);
    emit('close');
  };

  return {
    handleClose,
  };
}