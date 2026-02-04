import { computed } from 'vue';

import { IProps } from './P_16_C_9_inside_Obj';

import { useElementStyles } from './P_16_C_9_inside_UI';

import { imagePath } from './P_16_C_9_U6_assets';



export function useControl(props: IProps) {

  const { elementStyle } = useElementStyles(props);



  const imageSrc = computed(() => props.src || imagePath);



  return {

    elementStyle,

    imageSrc,

  };

}