// P_1_C_26_control.ts
import { onMounted } from 'vue';
import { useStore } from './P_1_C_26_U4_store';
import { P_1_C_26_Props, P_1_C_26_Emits } from './P_1_C_26_inside_Obj';

export function useControl(props: typeof P_1_C_26_Props, emit: typeof P_1_C_26_Emits) {
  const { state, actions } = useStore();

  onMounted(() => {
    // Behavior B-023: ON LOAD, HIDE component.
    // This is controlled by the 'visible' prop which defaults to false.
    // The parent component is responsible for toggling the 'visible' prop
    // based on events from other components (e.g., P_1_C_5).

    // Fetch initial data when the component is available in the DOM,
    // although it might be better to trigger this when the drawer becomes visible.
    actions.fetchUserData();
    actions.fetchUserNotifications();
  });
  
  const handleClose = () => {
    emit('close');
  };

  return {
    props,
    state,
    handleClose,
  };
}