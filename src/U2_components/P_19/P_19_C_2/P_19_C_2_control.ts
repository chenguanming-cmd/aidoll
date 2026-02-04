import { watch, onMounted } from 'vue';

import { IProps } from './P_19_C_2_inside_Obj';

import { useQRCodeState } from './P_19_C_2_inside_State';

import { generateQRCodeSrc } from './P_19_C_2_inside_utils';



type EmitFunction = (event: 'load' | 'error', payload: Event) => void;



export function useControl(props: IProps, emit: EmitFunction) {

  const state = useQRCodeState();



  const updateQRCode = async () => {

    if (!props.url) {

      state.qrCodeSrc = '';

      state.hasError = true;

      state.isLoading = false;

      return;

    }

    state.isLoading = true;

    state.hasError = false;

    try {

      state.qrCodeSrc = generateQRCodeSrc(props.url);

    } catch (error) {

      state.hasError = true;

      console.error('QR Code generation failed:', error);

    }

  };

  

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



  watch(() => props.url, updateQRCode, { immediate: true });



  onMounted(updateQRCode);

  

  // Set image to error state if the generated src is empty after initial load attempt

  watch(() => state.qrCodeSrc, (newSrc) => {

    if(!newSrc && !state.isLoading) {

        state.hasError = true;

    }

  });





  return {

    qrCodeSrc: state.qrCodeSrc,

    isLoading: state.isLoading,

    hasError: state.hasError,

    handleLoad,

    handleError,

  };

}