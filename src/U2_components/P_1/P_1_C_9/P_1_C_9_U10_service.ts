import { callGetUserData } from './P_1_C_9_U3_api';
import { useUserStore } from './P_1_C_9_U4_store';
import { triggerUserDataUpdate } from './P_1_C_9_U9_domain';

export const UserService = {
  async fetchAndStoreUserData() {
    try {
      const userData = await callGetUserData();
      const { state } = useUserStore();
      
      state.profile = userData;
      state.isLoggedIn = true;

      triggerUserDataUpdate(userData);

      return userData;
    } catch (error) {
      const { state } = useUserStore();
      state.isLoggedIn = false;
      return null;
    }
  }
};