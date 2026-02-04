import { computed } from 'vue';

import { IProps } from './P_99_C_37_inside_Obj';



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



  const levelDisplay = computed(() => {

    if (typeof props.level === 'number' && props.level > 0) {

      return '★'.repeat(props.level);

    }

    return '';

  });



  return { tag, textClasses, levelDisplay };

}