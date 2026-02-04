import { ref, computed } from 'vue';

import { IProps } from './P_10_C_13_inside_Obj';

import { placeholderImage } from './P_10_C_13_U6_assets';



export function useImage(props: IProps) {

  const hasError = ref(false);



  const handleError = () => {

    hasError.value = true;

  };



  const imageSource = computed(() => {

    return hasError.value || !props.src ? placeholderImage : props.src;

  });



  return { imageSource, handleError };

}