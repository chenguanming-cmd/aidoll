import { IProps } from './P_8_C_6_inside_Obj';

import { appNavigate } from '../../../U5_router/U5_router';



export function useControl(props: IProps, emit: (event: 'onClick') => void) {

  const handleClick = () => {

    emit('onClick');

    // Example of routing, can be enabled if needed

    // appNavigate('P_8_C_6');

  };



  return {

    handleClick,

  };

}