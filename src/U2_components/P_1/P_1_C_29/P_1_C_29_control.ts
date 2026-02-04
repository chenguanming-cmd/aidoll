// P_1_C_29_control.ts
import { P_1_C_29_Props } from './P_1_C_29_inside_Obj';

export function useControl(props: typeof P_1_C_29_Props) {
  // Behavior B-026: DISPLAY the corresponding character's avatar image.
  // This is handled declaratively by passing the 'src' prop to the el-avatar component.

  const handleImageError = (event: Event) => {
    console.error('Avatar image failed to load:', props.src, event);
    // Fallback logic can be implemented here if needed,
    // though the Avatar component might have its own fallback mechanisms.
    return true; // Propagate event
  };
  
  return {
    handleImageError,
  };
}