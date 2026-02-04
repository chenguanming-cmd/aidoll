import { computed } from 'vue';

import { IProps, IEmits } from './P_99_C_28_inside_Obj';



export function useVModel(props: IProps, emit: IEmits) {

  const internalValue = computed({

    get: () => props.modelValue,

    set: (value: string) => {

      emit('update:modelValue', value);

    },

  });



  return {

    internalValue,

  };

}