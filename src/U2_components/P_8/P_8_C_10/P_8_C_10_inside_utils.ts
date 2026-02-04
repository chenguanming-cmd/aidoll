import { computed } from 'vue';

import { IProps } from './P_8_C_10_inside_Obj';



export function useButton(props: IProps) {

  const isDisabled = computed(() => props.disabled || props.loading);

  const tag = computed(() => props.tag || 'button');



  const buttonClasses = computed(() => {

    const classes = ['custom-button'];

    if (props.type) {

      classes.push(`custom-button--${props.type}`);

    }

    if (props.size) {

      classes.push(`custom-button--${props.size}`);

    }

    if (props.plain) {

      classes.push('is-plain');

    }

    if (props.round) {

      classes.push('is-round');

    }

    if (props.circle) {

      classes.push('is-circle');

    }

    if (props.loading) {

      classes.push('is-loading');

    }

    if (isDisabled.value) {

      classes.push('is-disabled');

    }

    return classes;

  });



  return {

    buttonClasses,

    isDisabled,

    tag,

  };

}