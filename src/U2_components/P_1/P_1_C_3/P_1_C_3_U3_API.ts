export async function callGetUserNotifications(): Promise<any> {
  try {
    return Promise.resolve({
      count: 5,
    });
  } catch (error) {
    console.error('Error en callGetUserNotifications:', error);
    throw error;
  }
}