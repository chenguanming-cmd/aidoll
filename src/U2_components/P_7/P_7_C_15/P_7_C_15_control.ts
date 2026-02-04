import { IEmits } from './P_7_C_15_inside_Obj';

import { appNavigateToComponent } from './P_7_C_15_U5_router';



export function useControl(emit: IEmits) {

  const handleClick = () => {

    emit('onClick');

    appNavigateToComponent();

  };



  return {

    handleClick,

  };

}