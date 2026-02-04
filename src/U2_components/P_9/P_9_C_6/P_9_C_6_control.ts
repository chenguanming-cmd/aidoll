import { IProps } from './P_9_C_6_inside_Obj';

import { Ref } from 'vue';



interface IImageState {

  isLoading: Ref<boolean>;

  hasError: Ref<boolean>;

}



export function useControl(

  props: IProps,

  emit: (event: 'load' | 'error', e: Event) => void,

  state: IImageState

) {

  state.isLoading.value = true;

  state.hasError.value = false;



  const handleLoad = (e: Event) => {

    state.isLoading.value = false;

    state.hasError.value = false;

    emit('load', e);

  };



  const handleError = (e: Event) => {

    state.isLoading.value = false;

    state.hasError.value = true;

    emit('error', e);

  };



  return {

    handleLoad,

    handleError,

  };

}