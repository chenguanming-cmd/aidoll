import { ref } from 'vue';



export function useImageState() {

  const isLoading = ref(true);

  const hasError = ref(false);



  return {

    isLoading,

    hasError,

  };

}