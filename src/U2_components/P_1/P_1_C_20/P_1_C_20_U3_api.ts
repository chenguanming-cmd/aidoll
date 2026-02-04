export async function callGetUserNotifications(): Promise<any> {
  try {
    return Promise.resolve({ hasNewActivity: true });
  } catch (error) {
    console.error('Error en callGetUserNotifications:', error);
    throw error;
  }
}