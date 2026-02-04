export async function getStoryBranch(params: { branchId: string | number }) {
  try {
    console.log(`[API-001] Fetching story branch with id: ${params.branchId}`);
    await new Promise(resolve => setTimeout(resolve, 500));
    const mockData = { success: true, data: { storyboard: [], dialogue: [], assets: [] } };
    console.log("Fetched story branch data:", mockData);
    return mockData;
  } catch (error) {
    console.error('API call to getStoryBranch failed:', error);
    throw error;
  }
}