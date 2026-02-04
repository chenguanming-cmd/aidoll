import { computed } from 'vue';

import { IProps } from './P_7_C_16_inside_Obj';
export function useCard(props: IProps) {

  const cardClasses = computed(() => {

    const classes = ['custom-card'];

    if (props.shadow) {

      classes.push(`is-${props.shadow}-shadow`);

    } else {

      classes.push('is-always-shadow'); // Default shadow

    }

    if (props.shake) {
      classes.push('is-shaking');
    }

    return classes;

  });
  return {

    cardClasses,

  };

}
