import { computed } from 'vue';
import { IProps, IEmits } from './P_99_C_11_inside_Obj';

// This file implements the logic based on the CL_23 (Dialog) library component spec.
export function useDialog(props: IProps, emit: IEmits) {

  const handleClose = () => {
    // The before-close logic could be implemented here if needed.
    // For now, it directly emits the events.
    emit('update:visible', false);
    emit('close');
  };
  
  // Exposing a computed 'visible' state aligns with CL_23's exposed properties.
  const isVisible = computed(() => props.visible);

  return {
    handleClose,
    isVisible,
  };
}