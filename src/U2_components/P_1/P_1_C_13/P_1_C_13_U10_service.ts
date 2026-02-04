import { callFetchUserNotifications } from './P_1_C_13_U3_api';
import { useUserStore } from './P_1_C_13_U4_store';

export const NotificationService = {
  async fetchAndStoreNotifications() {
    try {
      const notificationData = await callFetchUserNotifications();
      const { state } = useUserStore();
      
      state.notifications = notificationData;

      return notificationData;
    } catch (error) {
      console.error("Error en el servicio de notificaciones:", error);
      return null;
    }
  }
};