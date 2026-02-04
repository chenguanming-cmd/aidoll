export async function loadStoryAssets(branchId: string | number) {
  console.log(`Loading all assets for branch story ${branchId}...`);
  await new Promise(resolve => setTimeout(resolve, 200));
  console.log(`Assets for branch story ${branchId} loaded.`);
  return true;
}