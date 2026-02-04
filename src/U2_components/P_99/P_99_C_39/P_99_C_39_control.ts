import { IProps } from './P_99_C_39_inside_Obj';



export function useControl(props: IProps, emit: (event: 'click', ...args: any[]) => void) {

  const handleClick = (evt: MouseEvent) => {

    emit('click', evt);

  };

  

  return {

    handleClick,

  };

}