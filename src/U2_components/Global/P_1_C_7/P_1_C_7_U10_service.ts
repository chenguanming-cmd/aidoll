import { callGetUserData } from './P_1_C_7_U3_api';
import { useUserStore } from './P_1_C_7_U4_store';
import { triggerUserDataUpdate } from './P_1_C_7_U9_domain';

export const UserService = {
  async fetchAndStoreUserData() {
    try {
      const userData = await callGetUserData();
      const { state } = useUserStore();
      
      state.profile = userData;
      state.isLoggedIn = true;

      triggerUserDataUpdate();

      return userData;
    } catch (error) {
      console.error("Error en el servicio de usuario al obtener datos:", error);
      const { state } = useUserStore();
      state.isLoggedIn = false;
      return null;
    }
  }
};