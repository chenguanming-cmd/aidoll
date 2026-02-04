import { reactive } from 'vue';

const userStoreModule = reactive({
  isLoggedIn: false,
  profile: {},
  notifications: { hasNewRechargeBonus: false },
});

export function useUserStore() {
  const actions = {
    fetchUserData: async () => {},
    fetchUserNotifications: async () => {},
    logout: () => {},
  };

  return {
    state: userStoreModule,
    ...actions,
  };
}