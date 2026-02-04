import { IProps, IEmits } from './P_17_C_18_inside_Obj';



export function useControl(props: IProps, emit: IEmits) {

  const handleConfirm = () => {

    emit('close');

  };



  return {

    handleConfirm,

  };

}