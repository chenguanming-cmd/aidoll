import { IProps } from './P_0_C_9_inside_Obj';



export function useControl(props: IProps, emit: (event: 'close', ...args: any[]) => void) {

  const handleClose = (event?: Event) => {

    emit('close', event);

  };



  return {

    handleClose,

  };

}