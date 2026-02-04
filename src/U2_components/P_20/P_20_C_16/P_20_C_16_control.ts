import { IProps, IEvents } from './P_20_C_16_inside_Obj';



export function useControl(props: IProps, emit: (event: keyof IEvents, ...args: any[]) => void) {

  const handleClick = () => {

    if (props.disabled || props.loading) {

      return;

    }

    emit('click');

  };



  return {

    handleClick,

  };

}