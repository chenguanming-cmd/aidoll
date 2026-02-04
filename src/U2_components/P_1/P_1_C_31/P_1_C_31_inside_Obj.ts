// P_1_C_31_inside_Obj.ts
import { PropType } from 'vue';

export const P_1_C_31_Props = {
  level: {
    type: [Number, String] as PropType<number | string>,
    required: true,
    default: '1',
  },
};