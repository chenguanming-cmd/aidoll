import { computed } from 'vue';
import { useStore as useVuexStore } from 'vuex';

export function useStore() {
  const store = useVuexStore();

  const isLoggedIn = computed(() => store.state.user.isLoggedIn);
  const profile = computed(() => store.state.user.profile);
  const notifications = computed(() => store.state.user.notifications);

  const fetchUserData = () => store.dispatch('user/fetchUserData');
  const fetchUserNotifications = () => store.dispatch('user/fetchUserNotifications');
  const logout = () => store.dispatch('user/logout');

  return {
    isLoggedIn,
    profile,
    notifications,
    fetchUserData,
    fetchUserNotifications,
    logout,
  };
}