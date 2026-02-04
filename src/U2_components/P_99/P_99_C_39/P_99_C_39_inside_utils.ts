import { computed } from 'vue';

import { IProps } from './P_99_C_39_inside_Obj';



export function useButton(props: IProps) {

  const tag = computed(() => props.tag || 'button');



  const buttonClasses = computed(() => {

    const classes = [];

    if (props.type) {

      classes.push(`btn-type--${props.type}`);

    }

    if (props.size) {

      classes.push(`btn-size--${props.size}`);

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

    if (props.disabled) {

      classes.push('is-disabled');

    }

    return classes;

  });



  return { tag, buttonClasses };

}