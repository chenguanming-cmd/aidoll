import { callFetchUserData } from './P_1_C_8_U3_api';
import { useUserStore } from './P_1_C_8_U4_store';
import { triggerUserUpdate } from './P_1_C_8_U9_domain';

export const UserService = {
  async fetchAndStoreUserData() {
    try {
      const userData = await callFetchUserData();
      const { state } = useUserStore();
      
      state.profile = userData;
      state.isLoggedIn = true;

      triggerUserUpdate(userData);

      return userData;
    } catch (error) {
      const { state } = useUserStore();
      state.isLoggedIn = false;
      return null;
    }
  }
};