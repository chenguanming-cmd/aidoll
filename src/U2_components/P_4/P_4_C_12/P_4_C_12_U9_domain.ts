// This file interfaces with the 'Story' domain services.
export function useStoryDomain() {
  const getStoryDetails = () => {
    console.log("Fetching details from Story domain");
  };

  return {
    getStoryDetails,
  };
}