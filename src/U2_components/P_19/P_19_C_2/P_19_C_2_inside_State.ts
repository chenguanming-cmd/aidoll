import { reactive } from 'vue';



interface IQRCodeState {

    qrCodeSrc: string;

    isLoading: boolean;

    hasError: boolean;

}



export function useQRCodeState() {

    const state: IQRCodeState = reactive({

        qrCodeSrc: '',

        isLoading: true,

        hasError: false,

    });

    return state;

}