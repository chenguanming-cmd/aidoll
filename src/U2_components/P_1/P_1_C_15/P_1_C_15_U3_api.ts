export async function callFetchUserNotifications(): Promise<any> {
  try {
    return Promise.resolve({ hasNewRechargeBonus: true });
  } catch (error) {
    console.error('Error en callFetchUserNotifications:', error);
    throw error;
  }
}