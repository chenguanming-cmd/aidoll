import { IProps } from './P_19_C_3_inside_Obj';

import { useImageState } from './P_19_C_3_inside_State';

import { triggerShareBehavior } from './P_19_C_3_U3_api';

import { watch } from 'vue';



type EmitFunction = (event: 'load' | 'error', payload?: Event) => void;



export function useControl(props: IProps, emit: EmitFunction) {

  const state = useImageState();



  const handleLoad = (event: Event) => {

    state.isLoading = false;

    state.hasError = false;

    emit('load', event);

  };



  const handleError = (event: Event) => {

    state.isLoading = false;

    state.hasError = true;

    emit('error', event);

  };



  const handleClick = () => {

    triggerShareBehavior({ cardId: props.src });

  };



  watch(() => props.src, (newSrc) => {

    state.isLoading = true;

    state.hasError = false;

  }, { immediate: true });



  return {

    isLoading: state.isLoading,

    hasError: state.hasError,

    handleLoad,

    handleError,

    handleClick,

  };

}