import { IProps, IEmits } from './P_99_C_17_inside_Obj';



export function useControl(props: IProps, emit: (event: IEmits[0], ...args: any[]) => void) {

  const handleClick = (evt: MouseEvent) => {

    emit('click', evt);

  };



  return {

    handleClick,

  };

}