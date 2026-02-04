import { computed } from 'vue';

import { IProps } from './P_10_C_1_inside_Obj';



export function useCharacterCard(props: IProps) {

  // This utility function can be used to add more complex logic

  // related to the component's data, such as formatting the character name.

  const displayName = computed(() => props.characterName);

  return { displayName };

}