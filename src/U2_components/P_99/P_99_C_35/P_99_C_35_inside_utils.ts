import { computed, CSSProperties } from 'vue';

import { IProps } from './P_99_C_35_inside_Obj';



export function useText(props: IProps) {

  const tag = computed(() => props.tag || 'span');



  const textClasses = computed(() => {

    const classes = [];

    if (props.type) {

      classes.push(`text-type--${props.type}`);

    }

    if (props.size) {

      classes.push(`text-size--${props.size}`);

    }

    if (props.truncated) {

      classes.push('is-truncated');

    }

    return classes;

  });



  return { tag, textClasses };

}