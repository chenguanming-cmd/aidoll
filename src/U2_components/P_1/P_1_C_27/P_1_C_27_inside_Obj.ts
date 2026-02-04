// P_1_C_27_inside_Obj.ts
import { PropType } from 'vue';
import { Character } from './P_1_C_27_inside_State';

export const P_1_C_27_Props = {
  characters: {
    type: Array as PropType<Character[]>,
    required: true,
    default: () => [],
  },
};

export type P_1_C_27_Emits = {
  (e: 'select-character', payload: { characterId: String }): void;
  (e: 'view-all-click'): void;
};