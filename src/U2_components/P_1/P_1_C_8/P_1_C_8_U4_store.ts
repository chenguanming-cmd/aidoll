import { reactive } from 'vue';

// Define an interface for a clearer data structure
interface UserProfile {
  id?: string;
  name?: string;
  vipLevel?: 'none' | 'regular' | 'gold'; // ✅ ADDED: vipLevel property
  [key: string]: any;
}

const userStoreModule = reactive({
  isLoggedIn: false,
  profile: {} as UserProfile, // Apply the interface
  notifications: {},
});

export function useUserStore() {
  const actions = {
    fetchUserData: async () => {
      console.log('Despachando fetchUserData...');
    },
    fetchUserNotifications: async () => {
      console.log('Despachando fetchUserNotifications...');
    },
    logout: () => {
      console.log('Despachando logout...');
    },
  };

  return {
    state: userStoreModule,
    ...actions,
  };
}