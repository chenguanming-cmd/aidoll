import { reactive } from 'vue';



export interface IImageState {

  isLoading: boolean;

  hasError: boolean;

}



export function useImageState(): IImageState {

  const state = reactive<IImageState>({

    isLoading: true,

    hasError: false,

  });

  return state;

}