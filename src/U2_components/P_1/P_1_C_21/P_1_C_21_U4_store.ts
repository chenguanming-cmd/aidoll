import { defineStore } from 'pinia';

// 1. Define your actual Pinia store with a unique ID ('sweetTravel').
export const useSweetTravelStore = defineStore('sweetTravel', {
  state: () => ({
    // Add any state your button might need, e.g., loading status
    isLoading: false,
  }),
  actions: {
    // Define any actions related to the button's function
    performAction() {
      this.isLoading = true;
      console.log("Performing action from the 'sweetTravel' store!");
      setTimeout(() => {
        this.isLoading = false;
      }, 1000);
    },
  },
});

// 2. Export the 'useStore' function that your component is trying to import.
// This function initializes the Pinia store and returns it.
export function useStore() {
  const store = useSweetTravelStore();
  
  // Return the store instance so your component can use it.
  return {
    store,
  };
}