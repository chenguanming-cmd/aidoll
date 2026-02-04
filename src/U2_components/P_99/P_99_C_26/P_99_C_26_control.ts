import { IProps, IEmits } from './P_99_C_26_inside_Obj';



export function useControl(props: IProps, emit: IEmits) {

  const handleClick = (event: MouseEvent) => {

    emit('click', event);

  };



  return {

    handleClick,

  };

}