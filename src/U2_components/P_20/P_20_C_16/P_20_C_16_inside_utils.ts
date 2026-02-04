import { computed } from 'vue';

import { IProps } from './P_20_C_16_inside_Obj';

import { buttonIconPath } from './P_20_C_16_U6_assets';



/**

 * Implements the logic based on the CL_9 Button library component.

 */

export function useButton(props: IProps) {

  const iconPath = computed(() => {

    return buttonIconPath;

  });



  const buttonClasses = computed(() => {

    return {

      'is-loading': props.loading,

      'is-disabled': props.disabled,

    };

  });



  return {

    iconPath,

    buttonClasses,

  };

}