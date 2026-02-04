// This file interfaces with the 'ProgressionService' service from the Story domain.
export function useProgressionService() {
  const saveProgression = (data: any) => {
    console.log(`Saving progression data via ProgressionService:`, data);
  };

  return {
    saveProgression,
  };
}