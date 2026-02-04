import { IEmits } from './P_99_C_42_inside_Obj';



export function useControl(emit: IEmits) {

  const handleEventButtonClick = () => {

    emit('close');

  };



  const handleReturnButtonClick = () => {

    emit('close');

  };



  return {

    handleEventButtonClick,

    handleReturnButtonClick,

  };

}