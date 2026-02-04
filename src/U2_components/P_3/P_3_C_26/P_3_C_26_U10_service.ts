import { getStoryBranch } from './P_3_C_26_U3_api';
import { loadStoryAssets } from './P_3_C_26_U6_assets';

export const StoryService = {
  async fetchAndPrepareStoryBranch(branchId: string | number) {
    try {
      console.log(`[Service] Fetching data for branch ${branchId}`);
      await getStoryBranch({ branchId });
      
      console.log(`[Service] Loading assets for branch ${branchId}`);
      await loadStoryAssets(branchId);

      return { success: true };
    } catch (error) {
      console.error(`[Service] Failed to get story branch ${branchId}`, error);
      return { success: false, error };
    }
  }
};