// P_1_C_26_U4_store.ts
import { computed } from 'vue';
import { useComponentState, UserState } from './P_1_C_26_inside_State';
import { fetchUserDataAPI, fetchUserNotificationsAPI, logoutAPI } from './P_1_C_26_U3_api';

// This is a mock store implementation.
// In a real application, you would use a state management library like Pinia or Vuex.
const { userState } = useComponentState();

const actions = {
  fetchUserData: async () => {
    const data = await fetchUserDataAPI();
    userState.value.profile = data;
    // Assuming login status is part of user data
    userState.value.isLoggedIn = !!data;
  },
  fetchUserNotifications: async () => {
    const data = await fetchUserNotificationsAPI();
    userState.value.notifications = data;
  },
  logout: async () => {
    await logoutAPI();
    userState.value.isLoggedIn = false;
    userState.value.profile = null;
    userState.value.notifications = null;
  },
};

export function useStore() {
  return {
    state: computed<UserState>(() => userState.value),
    actions,
  };
}