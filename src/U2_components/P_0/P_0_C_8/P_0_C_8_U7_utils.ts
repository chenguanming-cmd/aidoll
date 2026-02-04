import { computed } from 'vue';

import { IProps } from './P_0_C_8_inside_Obj';



export function useAlert(props: IProps) {

  const alertProps = computed(() => ({

    title: props.message,

    type: 'error',

    showIcon: true,

    closable: false

  }));



  return {

    alertProps

  };

}