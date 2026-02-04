const API_ENDPOINT = '/api/user/data';

export async function callGetUserData(): Promise<any> {
  try {
    console.log('Llamando a la API GetUserData...');
    return Promise.resolve({
      id: 'user123',
      name: 'John Doe',
      diamondCount: 123456,
    });
  } catch (error) {
    console.error('Error en callGetUserData:', error);
    throw error;
  }
}