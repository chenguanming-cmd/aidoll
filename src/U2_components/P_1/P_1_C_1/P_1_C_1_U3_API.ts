export async function callFetchUserData(): Promise<any> {
  try {
    return Promise.resolve({});
  } catch (error) {
    console.error('Error en callFetchUserData:', error);
    throw error;
  }
}

export async function callFetchUserNotifications(): Promise<any> {
  try {
    return Promise.resolve({ count: 1 });
  } catch (error) {
    console.error('Error en callFetchUserNotifications:', error);
    throw error;
  }
}