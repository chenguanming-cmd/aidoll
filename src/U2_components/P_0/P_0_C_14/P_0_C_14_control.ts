import { IProps, IEmits } from './P_0_C_14_inside_Obj';

import { navigateToPrivacyPolicy } from './P_0_C_14_U5_router';



export function useControl(props: IProps, emit: IEmits) {

  const handleClick = (event: MouseEvent) => {

    if (props.disabled) {

      event.preventDefault();

      return;

    }

    

    emit('click', event);

    

    // If it's a link to a route in the app, prevent default and navigate

    if (props.href === undefined || props.href === '#') {

        event.preventDefault();

        navigateToPrivacyPolicy();

    }

  };



  return {

    handleClick,

  };

}