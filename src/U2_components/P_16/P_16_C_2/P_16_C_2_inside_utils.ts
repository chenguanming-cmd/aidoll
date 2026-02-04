import { computed } from 'vue';

import { IProps } from './P_16_C_2_inside_Obj';



export function useCard(props: IProps) {

  const cardClasses = computed(() => {

    const classes = ['base-card'];

    if (props.shadow) {

      classes.push(`shadow--${props.shadow}`);

    } else {

      classes.push('shadow--hover'); 

    }

    

    if (props.isSelected) {

      classes.push('is-selected');

    }



    if (props.bodyClass) {

        classes.push(props.bodyClass);

    }

    

    return classes;

  });



  return {

    cardClasses,

  };

}