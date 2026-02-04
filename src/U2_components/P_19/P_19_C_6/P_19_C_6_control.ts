import { IProps } from './P_19_C_6_inside_Obj';

import { closeUIElement } from './P_19_C_6_U3_api';



type EmitFunction = (event: 'close') => void;



export function useControl(props: IProps, emit: EmitFunction) {

  const handleClick = () => {

    if (props.disabled) {

      return;

    }

    emit('close');

    closeUIElement({ componentId: 'P_19_C_6' });

  };



  return {

    handleClick,

  };

}