import { IImageState } from './P_99_C_23_inside_State';



export function useImageLogic(state: IImageState) {

  const handleLoad = () => {

    state.isLoading = false;

    state.hasError = false;

  };



  const handleError = () => {

    state.isLoading = false;

    state.hasError = true;

  };



  return {

    handleLoad,

    handleError,

  };

}