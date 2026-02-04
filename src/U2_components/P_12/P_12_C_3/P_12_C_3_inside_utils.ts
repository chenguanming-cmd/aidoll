import { computed } from 'vue';

import { iconPath } from './P_12_C_3_U6_assets';



export function useIcon() {

  const iconSrc = computed(() => iconPath);



  return {

    iconSrc,

  };

}