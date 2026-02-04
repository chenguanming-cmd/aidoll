import { ref } from 'vue';



const isLoading = ref(true);

const hasError = ref(false);



/**

 * Manages the internal reactive state of the component.

 */

export function usePageState() {

  return {

    isLoading,

    hasError,

  };

}