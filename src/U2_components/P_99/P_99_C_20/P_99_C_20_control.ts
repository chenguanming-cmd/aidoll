import { IProps, IEmits } from './P_99_C_20_inside_Obj';



export function useControl(props: IProps, emit: IEmits) {

  const handleClose = () => {

    emit('close');

  };



  const handleAction = () => {

    emit('action');

  };



  return {

    handleClose,

    handleAction,

  };

}