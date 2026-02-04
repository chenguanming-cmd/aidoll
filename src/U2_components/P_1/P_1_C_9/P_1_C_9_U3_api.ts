export async function callGetUserData(): Promise<any> {
  try {
    console.log('Llamando a la API GetUserData...');
    return Promise.resolve({
      id: 'user123',
      name: 'John Doe',
      avatarUrl: 'User_02_custom.png' 
    });
  } catch (error) {
    console.error('Error en callGetUserData:', error);
    throw error;
  }
}