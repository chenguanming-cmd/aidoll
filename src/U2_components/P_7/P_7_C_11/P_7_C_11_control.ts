import { IEmits } from './P_7_C_11_inside_Obj';

import { appNavigateToComponent } from './P_7_C_11_U5_router';



export function useControl(emit: IEmits) {

  const handleClick = () => {

    emit('onClick');

    appNavigateToComponent();

  };



  return {

    handleClick,

  };

}