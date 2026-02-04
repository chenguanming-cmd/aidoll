import { computed } from 'vue';

import { IProps } from './P_20_C_10_inside_Obj';



/**

 * Implements the logic based on the CL_29 Icon library component.

 * This can handle raw SVG content passed in the assetConfig.

 */

export function useShape(props: IProps) {

  const svgContent = computed(() => {

    return props.assetConfig?.svgContent || '';

  });



  return {

    svgContent,

  };

}