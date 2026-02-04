import { computed } from 'vue';

import { IProps } from './P_11_C_9_inside_Obj';



export function useRarityDisplay(props: IProps) {

  const displayValue = computed(() => {

    if (props.level === null || props.level === undefined) {

      return 'None';

    }



    const validLevel = Math.max(0, Math.floor(props.level));

    return '★'.repeat(validLevel);

  });



  return {

    displayValue,

  };

}