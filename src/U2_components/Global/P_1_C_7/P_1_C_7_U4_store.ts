import { defineStore } from 'pinia';
import { ref } from 'vue';

export const useUserStore = defineStore('user', () => {
  // State
  const diamondCount = ref(0);
  const avatarUrl = ref('');

  // Actions
  async function fetchUserProfile() {
    console.log('Fetching user profile from store...');
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const fetchedData = {
        avatarUrl: "User_02_custom.png",
        diamondCount: 99999,
      };

      // Update state
      diamondCount.value = fetchedData.diamondCount;
      avatarUrl.value = fetchedData.avatarUrl;
      console.log('User store updated:', { diamondCount: diamondCount.value });

    } catch (error) {
      console.error('Failed to fetch user profile:', error);
    }
  }

  // You only need to call fetchUserProfile() once when the app loads,
  // for example in your main App.vue file.

  return { diamondCount, avatarUrl, fetchUserProfile };
});