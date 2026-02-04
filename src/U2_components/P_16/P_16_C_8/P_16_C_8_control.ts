import { computed } from 'vue';

import { IProps } from './P_16_C_8_inside_Obj';

import { useElementStyles } from './P_16_C_8_inside_UI';

import { gifPath } from './P_16_C_8_U6_assets';



export function useControl(props: IProps) {

  const { elementStyle } = useElementStyles(props);



  const isVisible = computed(() => props.isSelected);



  return {

    isVisible,

    elementStyle,

    gifSrc: gifPath,

  };

}