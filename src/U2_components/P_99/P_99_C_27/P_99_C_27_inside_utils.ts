import { computed } from 'vue';

import { IProps, IEmits } from './P_99_C_27_inside_Obj';



export function useVModel(props: IProps, emit: IEmits) {

  const searchValue = computed({

    get: () => props.modelValue,

    set: (value: string) => {

      emit('update:modelValue', value);

    },

  });



  return {

    searchValue,

  };

}