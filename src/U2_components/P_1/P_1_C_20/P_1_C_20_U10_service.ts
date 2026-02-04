import { callGetUserNotifications } from './P_1_C_20_U3_api';
import { useUserStore } from './P_1_C_20_U4_store';
import { triggerNewActivity } from './P_1_C_20_U9_domain';

export const NotificationService = {
  async fetchAndStoreNotifications() {
    try {
      const notificationData = await callGetUserNotifications();
      const { state } = useUserStore();
      
      state.notifications = notificationData;

      if (notificationData.hasNewActivity) {
        triggerNewActivity(notificationData);
      }

      return notificationData;
    } catch (error) {
      console.error("Error en el servicio de notificaciones:", error);
      return null;
    }
  }
};