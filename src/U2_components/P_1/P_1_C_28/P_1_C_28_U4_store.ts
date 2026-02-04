// P_1_C_28_U4_store.ts
import { ref, computed } from 'vue';
import { UserState } from './P_1_C_28_inside_State';
import { fetchUserDataAPI, fetchUserNotificationsAPI, logoutAPI } from './P_1_C_28_U3_api';

const storeState = ref<UserState>({
  isLoggedIn: false,
  profile: null,
  notifications: null,
});

const actions = {
  fetchUserData: async () => {
    const data = await fetchUserDataAPI();
    storeState.value.profile = data;
    storeState.value.isLoggedIn = !!data;
  },
  fetchUserNotifications: async () => {
    const data = await fetchUserNotificationsAPI();
    storeState.value.notifications = data;
  },
  logout: async () => {
    await logoutAPI();
    storeState.value.isLoggedIn = false;
    storeState.value.profile = null;
    storeState.value.notifications = null;
  },
};

export function useStore() {
  return {
    state: computed(() => storeState.value),
    actions,
  };
}