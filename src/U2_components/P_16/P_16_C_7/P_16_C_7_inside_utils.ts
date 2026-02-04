import { computed } from 'vue';

import { IProps } from './P_16_C_7_inside_Obj';

import { iconPathDefault, iconPathSelected } from './P_16_C_7_U6_assets';



export function useIcon(props: IProps) {

  const iconSrc = computed(() => {

    return props.isSelected ? iconPathSelected : iconPathDefault;

  });



  return {

    iconSrc,

  };

}