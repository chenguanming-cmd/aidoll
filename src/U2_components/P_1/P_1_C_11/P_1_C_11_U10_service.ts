import { callFetchUserData } from './P_1_C_11_U3_api';
import { useUserStore } from './P_1_C_11_U4_store';

export const UserService = {
  async fetchAndStoreUserData() {
    try {
      const userData = await callFetchUserData();
      const { state } = useUserStore();
      
      state.profile = userData;
      state.isLoggedIn = true;

      return userData;
    } catch (error) {
      const { state } = useUserStore();
      state.isLoggedIn = false;
      return null;
    }
  }
};