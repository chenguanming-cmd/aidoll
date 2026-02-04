import { computed } from 'vue';
import { IProps } from './P_3_C_22_inside_Obj';

export function useControl(props: IProps) {
  const playerName = computed(() => props.playerName);
  return {
    playerName,
  };
}