import { useUserStore } from './P_1_C_5_U4_store';
import { useApi } from './P_1_C_5_U3_api';
import { useRouter } from './P_1_C_5_U5_router';

export function useControl(props: any, emit: any) {
  const store = useUserStore();
  const api = useApi();
  const router = useRouter();

  const handleClick = () => {
    if (props.disabled) {
      console.log('Button is disabled.');
      return;
    }
    // Behavior B-003: ON CLICK, trigger...
    // The component emits a 'click' event. The parent component is responsible
    // for listening to this event and making P_1_C_26 slide in.
    emit('click');
  };

  return {
    handleClick,
    // Exposing store state for potential use in template if needed
    isLoggedIn: store.isLoggedIn,
  };
}