export async function fetchCurrentUserApi() {
  try {
    console.log("Fetching current user...");
    // Mock API call
    await new Promise(resolve => setTimeout(resolve, 500));
    const mockUserData = { id: 'user-001', name: 'John Doe' };
    console.log("Fetched current user data:", mockUserData);
    return mockUserData;
  } catch (error) {
    console.error('API call to fetchCurrentUser failed:', error);
    throw error;
  }
}