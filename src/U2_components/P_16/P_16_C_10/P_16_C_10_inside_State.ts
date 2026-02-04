import { reactive } from 'vue';



// Example of internal state, e.g., to handle async operations.

export function useComponentState() {

  const state = reactive({

    isProcessing: false,

  });



  const setProcessing = (status: boolean) => {

    state.isProcessing = status;

  };



  return {

    state,

    setProcessing,

  };

}