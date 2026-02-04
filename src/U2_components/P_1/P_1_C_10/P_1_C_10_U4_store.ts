import { reactive } from 'vue';

const userStoreModule = reactive({
  isLoggedIn: false,
  profile: {},
  notifications: { count: 0, hasNewAvatar: false },
});

export function useUserStore() {
  const actions = {
    fetchUserData: async () => {},
    fetchUserNotifications: async () => {
      console.log('Despachando fetchUserNotifications...');
    },
    logout: () => {},
  };

  return {
    state: userStoreModule,
    ...actions,
  };
}