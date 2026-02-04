import { computed } from 'vue';

import { IProps } from './P_19_C_6_inside_Obj';



// This util file could be expanded to handle more complex button states,

// like applying different classes for loading or disabled states.

export function useButtonState(props: IProps) {

  const isDisabled = computed(() => props.disabled || props.loading);



  const containerClasses = computed(() => {

    const classes = ['image-button-container'];

    if (isDisabled.value) {

      classes.push('is-disabled');

    }

    return classes;

  });



  return {

    isDisabled,

    containerClasses,

  };

}