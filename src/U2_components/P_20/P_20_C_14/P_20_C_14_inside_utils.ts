import { computed } from 'vue';

import { IProps } from './P_20_C_14_inside_Obj';



/**

 * Implements the logic based on the CL_62 Text library component.

 */

export function useText(props: IProps) {

  const displayText = computed(() => {

    return props.assetConfig?.text || '';

  });



  return {

    displayText,

  };

}