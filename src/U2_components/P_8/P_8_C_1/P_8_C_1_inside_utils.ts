import { computed } from 'vue';

import { IProps } from './P_8_C_1_inside_Obj';



export function useCard(props: IProps) {

  const cardClasses = computed(() => {

    const classes = ['custom-card'];

    if (props.shadow) {

      classes.push(`is-${props.shadow}-shadow`);

    }

    return classes;

  });



  return {

    cardClasses,

  };

}