import { callGetUserNotifications } from './P_1_C_10_U3_api';
import { useUserStore } from './P_1_C_10_U4_store';
import { triggerNewMessage, triggerNewAvatarUnlock } from './P_1_C_10_U9_domain';

export const NotificationService = {
  async fetchAndStoreNotifications() {
    try {
      const notificationData = await callGetUserNotifications();
      const { state } = useUserStore();
      
      state.notifications = notificationData;

      if (notificationData.newMessages > 0) {
        triggerNewMessage(notificationData.newMessages);
      }
      if (notificationData.newAvatarUnlocks > 0) {
        triggerNewAvatarUnlock();
      }

      return notificationData;
    } catch (error) {
      console.error("Error en el servicio de notificaciones:", error);
      return null;
    }
  }
};