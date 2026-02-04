export async function fetchCurrentUserApi() {
  try {
    console.log("Fetching current user...");
    await new Promise(resolve => setTimeout(resolve, 500));
    const mockUserData = { id: 'user-003', name: 'Alex Ray' };
    console.log("Fetched current user data:", mockUserData);
    return mockUserData;
  } catch (error) {
    console.error('API call to fetchCurrentUser failed:', error);
    throw error;
  }
}