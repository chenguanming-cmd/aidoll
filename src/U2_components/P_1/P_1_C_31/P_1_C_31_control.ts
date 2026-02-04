// P_1_C_31_control.ts
import { computed } from 'vue';
import { P_1_C_31_Props } from './P_1_C_31_inside_Obj';

export function useControl(props: typeof P_1_C_31_Props) {
  // Behavior B-028: DISPLAY the character's current level.
  // This is handled by the computed property below.
  // The 'UPDATE' on levelUp event is handled reactively by Vue
  // when the parent component passes a new 'level' prop.
  const formattedLevel = computed(() => `Level.${props.level}`);

  return {
    formattedLevel,
  };
}