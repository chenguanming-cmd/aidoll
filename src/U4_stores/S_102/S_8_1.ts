import { defineStore } from 'pinia';
// [Strict] 引入 API
import { CharacterListApi, CharacterDTO } from '@/U3_api/P_8/A_CharacterList';
import { appNavigate } from '@/U5_router/U5_router';

export const useS8_1Store = defineStore('S_8_1', {
  state: () => ({
    // [FID_P8_001] 所有角色数据
    allCharacters: [] as CharacterDTO[],
    
    // [FID_P8_002] 当前选中角色ID
    selectedCharacterId: null as string | null,
    
    // [FID_P8_003] 加载状态
    isLoading: false,
    
    error: null as string | null,
  }),

  getters: {
    // [FID_P8_004] 已解锁角色列表 (Computed)
    unlockedCharacters(state): CharacterDTO[] {
        return state.allCharacters.filter(c => c.isUnlocked);
    },

    // [FID_P8_005] 未解锁角色列表 (Computed)
    lockedCharacters(state): any[] {
        // 适配 P_8_C_14 的接口需求，可能需要转换字段
        return state.allCharacters
            .filter(c => !c.isUnlocked)
            .map(c => ({ 
                ...c, 
                id: c.id, 
                name: c.name, 
                avatar: c.avatarUrl // 适配字段名差异
            }));
    },

    // [FID_P8_006] 当前选中角色详细数据
    selectedCharacterData(state): CharacterDTO | null {
        if (!state.selectedCharacterId) return null;
        return state.allCharacters.find(c => c.id === state.selectedCharacterId) || null;
    }
  },

  actions: {
    // [Init] 初始化页面数据
    async initCharacters() {
        this.isLoading = true;
        this.error = null;
        try {
            this.allCharacters = await CharacterListApi.fetchCharacters();
            
            // 默认选中第一个已解锁角色
            const firstUnlocked = this.unlockedCharacters[0];
            if (firstUnlocked && !this.selectedCharacterId) {
                this.selectedCharacterId = firstUnlocked.id;
            }
        } catch (e: any) {
            console.error('[S_8_1] Init failed', e);
            this.error = e.message || 'Failed to fetch characters';
        } finally {
            this.isLoading = false;
        }
    },

    // [Action] 选择角色 (事件编号 50: selectRole)
    selectRole(characterId: string) {
        this.selectedCharacterId = characterId;
    },

    // [Action] 跳转聊天 (事件编号 50: goChat)
    goChat() {
        if (this.selectedCharacterId) {
            console.log(`[S_8_1] Navigating to chat with ${this.selectedCharacterId}`);
            // 跳转 P_6，携带当前角色ID
            appNavigate('P_6', { characterId: this.selectedCharacterId });
        }
    }
  }
});