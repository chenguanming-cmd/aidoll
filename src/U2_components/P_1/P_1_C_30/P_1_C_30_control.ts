// P_1_C_30_control.ts
import { P_1_C_30_Props } from './P_1_C_30_inside_Obj';

export function useControl(props: typeof P_1_C_30_Props) {
  // Behavior B-027: DISPLAY the corresponding character's name.
  // This is handled declaratively by passing the 'name' prop to the el-text component.
  // No additional logic is required in the control script.

  return {
    props,
  };
}