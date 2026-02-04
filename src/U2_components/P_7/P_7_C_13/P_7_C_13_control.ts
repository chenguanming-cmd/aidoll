import { IProps, IEmits } from './P_7_C_13_inside_Obj';

import { appNavigateToComponent } from './P_7_C_13_U5_router';



export function useControl(props: IProps, emit: IEmits) {

  const handleClose = (evt: MouseEvent) => {

    emit('close', evt);

  };



  const handleClick = (evt: MouseEvent) => {

    if (props.checked !== undefined) {

      emit('update:checked', !props.checked);

    }

    emit('click', evt);

    appNavigateToComponent();

  };



  return {

    handleClose,

    handleClick,

  };

}