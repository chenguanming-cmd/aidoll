// P_1_C_26_inside_State.ts
import { ref } from 'vue';

export interface Profile {
  // Define profile properties based on actual data structure
  [key: string]: any;
}

export interface Notifications {
  // Define notification properties based on actual data structure
  [key: string]: any;
}

export interface UserState {
  isLoggedIn: boolean;
  profile: Profile | null;
  notifications: Notifications | null;
}

export function useComponentState() {
  const userState = ref<UserState>({
    isLoggedIn: false,
    profile: null,
    notifications: null,
  });

  return {
    userState,
  };
}