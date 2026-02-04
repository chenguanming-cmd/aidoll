import { IProps, IEmits } from './P_0_C_1_inside_Obj';

import { IState } from './P_0_C_1_inside_State';



export function useControl(props: IProps, emit: IEmits, state: IState) {

  const handleError = () => {

    console.error('Video failed to load:', props.src);

    state.hasError = true;

    emit('load-error');

  };



  return {

    handleError,

  };

}