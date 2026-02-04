import { defineStore } from 'pinia';
import { UserProfileApi, AvatarDataResponse, AvatarItemDTO } from '@/U3_api/P_12/A_UserProfile';
// Import the shared user store to sync updates
import { useUserStore } from '@/U4_stores/user'; 

export const useS12_2Store = defineStore('S_12_2', {
  state: () => ({
    // [FID_P12_001] Current Avatar URL (synced copy)
    avatarUrl: '' as string,
    
    // [FID_P12_002] All available avatar data
    allAvatars: {
        system: [],
        rewards: [],
        store: []
    } as AvatarDataResponse,
    
    // [Requirement Change] Default is now TRUE so the grid is always shown
    isAvatarGridVisible: true,
    
    isLoading: false,
  }),

  actions: {
    async initAvatarData() {
        this.isLoading = true;
        try {
            // Fetch current user data
            const user = await UserProfileApi.fetchUserProfile();
            this.avatarUrl = user.avatarUrl;
            
            // Fetch the list of all available avatars
            this.allAvatars = await UserProfileApi.fetchAllAvatars();
        } catch (e) {
            console.error('[S_12_2] Init failed', e);
        } finally {
            this.isLoading = false;
        }
    },

    // [Action] Select an avatar
    async selectAvatar(avatar: AvatarItemDTO) {
        if (avatar.isLocked) {
            alert(`Locked: ${avatar.unlockCondition}`);
            return;
        }
        
        if (avatar.type === 'store' && !avatar.isPurchased) {
            return; // Handled by S_12_3 (Purchase)
        }

        try {
            // 1. Call API to update avatar
            await UserProfileApi.updateAvatar(avatar.src);
            
            // 2. Update local state
            this.avatarUrl = avatar.src;

            // 3. Sync with global User Store so P_1_C_9 updates immediately
            const globalUserStore = useUserStore();
            // Assuming the global store has an action or we can update profile directly
            if (globalUserStore.profile) {
                globalUserStore.profile.avatarUrl = avatar.src;
            }
            
        } catch (e) {
            console.error('[S_12_2] Update failed', e);
        }
    }
  }
});