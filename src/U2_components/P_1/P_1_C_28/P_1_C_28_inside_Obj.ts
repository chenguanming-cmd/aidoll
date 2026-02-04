// P_1_C_28_inside_Obj.ts
import { PropType } from 'vue';
import { CharacterData } from './P_1_C_28_inside_State';

export const P_1_C_28_Props = {
  characterData: {
    type: Object as PropType<CharacterData>,
    required: true,
    default: () => ({}),
  },
};

export type P_1_C_28_Emits = (e: 'click', payload: { characterId: string }) => void;