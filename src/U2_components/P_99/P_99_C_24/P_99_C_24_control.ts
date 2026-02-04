import { IProps, IEmits } from './P_99_C_24_inside_Obj';



export function useControl(props: IProps, emit: IEmits) {

  const handleConfirm = () => {

    emit('confirm');

  };



  const handleCancel = () => {

    emit('cancel');

  };



  return {

    handleConfirm,

    handleCancel,

  };

}