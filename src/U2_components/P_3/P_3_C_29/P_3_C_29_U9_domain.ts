import { StoryService } from './P_3_C_29_U10_service';

export function useDomain() {
  const handleSelectBranch = async (branchId: string | number) => {
    console.log(`[Domain] Handling select for branchId: ${branchId}`);
    await StoryService.fetchAndPrepareStoryBranch(branchId);
    console.log(`[Domain] Branch story ${branchId} is ready to be played.`);
  };

  return {
    handleSelectBranch,
  };
}