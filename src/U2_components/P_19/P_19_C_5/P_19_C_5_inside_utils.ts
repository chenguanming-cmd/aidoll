import { computed } from 'vue';

import { IProps } from './P_19_C_5_inside_Obj';



export function useContainer(props: IProps) {

  const containerClasses = computed(() => {

    const classes = ['share-container'];

    const dir = props.direction || 'horizontal'; // Default to horizontal

    classes.push(`container-${dir}`);

    return classes;

  });



  return {

    containerClasses,

  };

}