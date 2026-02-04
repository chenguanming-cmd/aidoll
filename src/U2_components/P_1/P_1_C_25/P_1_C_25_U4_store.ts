import { computed } from 'vue';
import { useStore } from 'vuex';

export function useUserStore() {
  const store = useStore();

  return {
    isLoggedIn: computed(() => store.state.user.isLoggedIn),
    profile: computed(() => store.state.user.profile),
    notifications: computed(() => store.state.user.notifications),
    fetchUserData: () => store.dispatch('fetchUserData'),
    fetchUserNotifications: () => store.dispatch('fetchUserNotifications'),
    logout: () => store.dispatch('logout'),
  };
}