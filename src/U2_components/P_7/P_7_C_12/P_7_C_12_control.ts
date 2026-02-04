import { IEmits } from './P_7_C_12_inside_Obj';

import { appNavigateToComponent } from './P_7_C_12_U5_router';



export function useControl(emit: IEmits) {

  const handleClick = () => {

    emit('onClick');

    appNavigateToComponent();

  };



  return {

    handleClick,

  };

}