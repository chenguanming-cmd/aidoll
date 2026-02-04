import { defineStore } from 'pinia';
import { UserProfileApi, UserInfoDTO } from '@/U3_api/P_12/A_UserProfile';
import { ProfileInputDC } from '@/U9_domain/DC/ProfileInputDC';

export const useS12_1Store = defineStore('S_12_1', {
  state: () => ({
    // [FID_P12_001] 部分: 用户名
    username: '' as string,
    
    // [FID_P12_003] 编辑模式状态
    isEditingUsername: false,
    
    // [FID_P12_004] 临时编辑值
    editableUsername: '',

    isLoading: false,

    usernameEditHasError: false,

    isSavingUsername: false,
  }),

  actions: {
    async initUserData() {
        this.isLoading = true;
        try {
            const data = await UserProfileApi.fetchUserProfile();
            this.username = data.username;
            // 初始时不处于编辑模式
            this.isEditingUsername = false; 
        } catch (e) {
            console.error('[S_12_1] Init failed', e);
        } finally {
            this.isLoading = false;
        }
    },

    // [Action] 进入编辑模式 (事件编号 70: enterEdit)
    enterEdit() {
        this.editableUsername = this.username;
        this.isEditingUsername = true;
        this.usernameEditHasError = false;
    },

    // [Action] 保存用户名 (事件编号 70: saveUsername)
    async saveUsername(newVal: string) {
        if (this.isSavingUsername) return;

        if (!newVal || newVal === this.username) {
            this.isEditingUsername = false;
            this.usernameEditHasError = false;
            return;
        }
        
        try {
            this.isSavingUsername = true;
            this.usernameEditHasError = false;

            const res = await ProfileInputDC.dc_profile_edit(newVal);
            if (!res.ok) {
                this.usernameEditHasError = true;
                return;
            }

            await UserProfileApi.updateUsername(newVal);
            this.username = newVal;
            this.isEditingUsername = false;
            this.usernameEditHasError = false;
        } catch (e) {
            console.error('[S_12_1] Save failed', e);
            this.usernameEditHasError = true;
            // 这里可以处理回滚或错误提示
        } finally {
            this.isSavingUsername = false;
        }
    }
  }
});
