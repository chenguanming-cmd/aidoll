export async function callFetchUserData(): Promise<any> {
  try {
    return Promise.resolve({
      id: 'user123',
      name: 'John Doe',
    });
  } catch (error) {
    console.error('Error en callFetchUserData:', error);
    throw error;
  }
}