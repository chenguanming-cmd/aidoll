import { computed } from 'vue';

import { IProps } from './P_12_C_2_inside_Obj';



export function useUsernameDisplay(props: IProps) {

  // The defaultValue from YAML is used as the placeholder.

  const placeholderText = computed(() => 'Enter your game name');



  return {

    placeholderText,

  };

}