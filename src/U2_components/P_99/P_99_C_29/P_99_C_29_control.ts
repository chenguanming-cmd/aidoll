import { IProps, IEmits } from './P_99_C_29_inside_Obj';

import { triggerSearch } from './P_99_C_29_U3_api';

import { navigateToSearch } from './P_99_C_29_U5_router';



export function useControl(props: IProps, emit: IEmits) {

  const handleClick = () => {

    if (props.disabled) {

      return;

    }

    emit('click');

    triggerSearch();

    navigateToSearch();

  };



  return {

    handleClick,

  };

}