import { computed } from 'vue';

import { IProps } from './P_12_C_13_inside_Obj';

import { iconPath } from './P_12_C_13_U6_assets';



export function usePriceDisplay(props: IProps) {

  const displayText = computed(() => props.value.toString());

  

  const iconSrc = computed(() => iconPath);



  return {

    displayText,

    iconSrc,

  };

}