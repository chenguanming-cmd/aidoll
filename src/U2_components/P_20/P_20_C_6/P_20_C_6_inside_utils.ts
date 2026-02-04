import { computed, Ref } from 'vue';

import { IProps } from './P_20_C_6_inside_Obj';

import { defaultImagePath } from './P_20_C_6_U6_assets';



interface IImageState {

  isLoading: Ref<boolean>;

  hasError: Ref<boolean>;

}



/**

 * Implements the logic based on the CL_30 Image library component.

 * It handles image source resolution, lazy loading, and error fallbacks.

 */

export function useImage(props: IProps, state: IImageState) {

  const { isLoading, hasError } = state;



  const imageUrl = computed(() => {

    return props.assetConfig?.url || defaultImagePath;

  });



  const altText = computed(() => '图片5');



  const handleLoad = () => {

    isLoading.value = false;

    hasError.value = false;

  };



  const handleError = () => {

    isLoading.value = false;

    hasError.value = true;

  };



  return {

    imageUrl,

    altText,

    handleLoad,

    handleError,

  };

}