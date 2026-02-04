export async function callFetchUserData(): Promise<any> {
  try {
    console.log('Llamando a la API fetchUserData...');
    return Promise.resolve({
      id: 'user123',
      name: 'John Doe',
      // ✅ CHANGED: Use a level string for more detailed status
      vipLevel: 'gold', // Possible values: 'none', 'regular', 'gold'
    });
  } catch (error) {
    console.error('Error en callFetchUserData:', error);
    throw error;
  }
}