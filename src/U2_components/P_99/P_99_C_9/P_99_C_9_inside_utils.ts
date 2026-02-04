import { computed } from 'vue';

import { IProps } from './P_99_C_9_inside_Obj';



export function useButton(props: IProps) {

  const buttonClasses = computed(() => {

    const classes = ['p-99-c-9'];

    if (props.type) {

      classes.push(`btn-type--${props.type}`);

    }

    if (props.size) {

      classes.push(`btn-size--${props.size}`);

    }

    if (props.loading) {

      classes.push('is-loading');

    }

    if (props.disabled) {

      classes.push('is-disabled');

    }

    return classes;

  });



  return { buttonClasses };

}