import { reactive } from 'vue';



interface IImageState {

    isLoading: boolean;

    hasError: boolean;

}



export function useImageState() {

    const state: IImageState = reactive({

        isLoading: true,

        hasError: false,

    });

    return state;

}