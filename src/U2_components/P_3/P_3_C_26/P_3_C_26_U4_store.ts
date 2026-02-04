export async function fetchCurrentUserApi() {
  try {
    console.log("Dispatching fetchCurrentUser...");
    await new Promise(resolve => setTimeout(resolve, 500));
    const mockUserData = { id: 'user-123', name: 'Current User' };
    console.log("Fetched current user data:", mockUserData);
    return mockUserData;
  } catch (error) {
    console.error('Action dispatch for fetchCurrentUser failed:', error);
    throw error;
  }
}