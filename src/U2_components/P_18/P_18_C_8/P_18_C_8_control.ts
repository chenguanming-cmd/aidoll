import { IProps } from './P_18_C_8_inside_Obj';



export function useControl(props: IProps, emit: (event: 'close') => void) {

  const handleClick = () => {

    emit('close');

  };



  return {

    handleClick,

  };

}