import { defineStore } from 'pinia';
import { 
  callFetchUserData, 
  callFetchUserNotifications, 
  callUpdateUsername, 
  callUpdateAvatar 
} from '@/U3_api/user';

export interface Avatar {
  id: string;
  src: string;
  type?: 'system' | 'reward' | 'store';
  isLocked?: boolean;
  unlockCondition?: string;
  isPurchased?: boolean;
  priceData?: {
    currency: string;
    amount: number;
  };
}

export const Avatar: Avatar = {
  id: '',
  src: '',
  type: 'system',
  isLocked: false,
  unlockCondition: '',
  isPurchased: false,
  priceData: undefined
};

// [FID_P1_C8_001] & [FID_P1_C8_002] 数据结构定义
export interface UserProfile {
  username: string;
  avatarUrl: string;
  diamondCount: number;
  vipLevel?: 'none' | 'regular' | 'gold'; // 新增字段
}

export interface UserNotification {
  id: number;
  message: string;
}

export const useUserStore = defineStore('user', {
  state: () => ({
    isLoggedIn: false,
    profile: null as UserProfile | null,
    notifications: [] as UserNotification[],
    isLoading: false,
  }),

  getters: {
    userAvatar: (state): string => state.profile?.avatarUrl || '',
    username: (state): string => state.profile?.username || '',
    // [FID_P1_C8_002] 简单的 getter 辅助判断
    isVip: (state): boolean => state.profile?.vipLevel === 'gold' || state.profile?.vipLevel === 'regular',
  },

  actions: {
    // 1. 获取用户数据 (调用 API)
    async fetchUserData() {
      this.isLoading = true;
      try {
        const data = await callFetchUserData();
        this.profile = data;
        this.isLoggedIn = true;
      } catch (error) {
        console.error('Failed to update user store:', error);
        this.logout();
      } finally {
        this.isLoading = false;
      }
    },

    // 2. 获取通知 (调用 API)
    async fetchUserNotifications() {
      try {
        const list = await callFetchUserNotifications();
        this.notifications = list;
      } catch (error) {
        console.error('Failed to fetch notifications:', error);
      }
    },

    // 3. 更新用户名 (调用 API)
    async updateUsername(newName: string) {
      if (!this.profile) return;
      try {
        const success = await callUpdateUsername(newName);
        if (success) {
          this.profile.username = newName;
        }
      } catch (error) {
        console.error(error);
      }
    },

    // 4. 更新头像 (调用 API + 乐观更新)
    async updateAvatar(newAvatarUrl: string) {
      if (!this.profile) return;
      const oldAvatarUrl = this.profile.avatarUrl;
      this.profile.avatarUrl = newAvatarUrl; // 乐观更新

      try {
        const success = await callUpdateAvatar(newAvatarUrl);
        if (!success) throw new Error('API Failed');
      } catch (error) {
        this.profile.avatarUrl = oldAvatarUrl; // 回滚
        console.error('Avatar update failed:', error);
      }
    },

    logout() {
      this.isLoggedIn = false;
      this.profile = null;
      this.notifications = [];
    },
  },
});