// P_1_C_30_U4_store.ts
import { ref, computed } from 'vue';
import { UserState } from './P_1_C_30_inside_State';
import { fetchUserDataAPI, fetchUserNotificationsAPI, logoutAPI } from './P_1_C_30_U3_api';

const storeState = ref<UserState>({
  isLoggedIn: false,
  profile: null,
  notifications: null,
});

const actions = {
  fetchUserData: async () => {
    storeState.value.profile = await fetchUserDataAPI();
    storeState.value.isLoggedIn = !!storeState.value.profile;
  },
  fetchUserNotifications: async () => {
    storeState.value.notifications = await fetchUserNotificationsAPI();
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