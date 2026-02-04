export async function callGetUserNotifications(): Promise<any> {
  try {
    console.log('Llamando a la API GetUserNotifications...');
    return Promise.resolve({
      newMessages: 3,
      newAvatarUnlocks: 1,
    });
  } catch (error) {
    console.error('Error en callGetUserNotifications:', error);
    throw error;
  }
}