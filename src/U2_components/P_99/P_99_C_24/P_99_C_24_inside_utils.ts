import { computed } from 'vue';

import { IProps, IEmits } from './P_99_C_24_inside_Obj';



export function useDialog(props: IProps, emit: IEmits) {

  const isVisible = computed({

    get: () => props.visible,

    set: (value) => {

      if (!value) {

        emit('cancel');

      }

    },

  });



  return {

    isVisible,

  };

}