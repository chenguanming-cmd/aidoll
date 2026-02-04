import { defineStore } from 'pinia';
import { callGetCharacterList } from '@/U3_api/characters';
import type { CharacterListItem } from '@/U3_api/characters';

export const useCharactersStore = defineStore('characters', {
  state: () => ({
    characters: [] as CharacterListItem[],
    // [FID_P1_002] 核心：当前轮播图选中的角色对象
    // P_1_C_25 (Carousel) 写入此状态
    // P_1_C_11 (Name) 和 P_1_C_16 (Share) 读取此状态
    activeCarouselCharacter: {
      id: '',
      name: 'Loading...', 
      imageUrl: '',
      level: 0
    } as CharacterListItem,
  }),

  actions: {
    // 初始化角色列表
    async initCharacters() {
      try {
        const list = await callGetCharacterList();
        this.characters = list;
        
        // 默认选中第一个
        if (list.length > 0) {
          this.setActiveCharacter(list[0]);
        }
      } catch (error) {
        console.error('Store: Failed to load characters', error);
      }
    },

    // 保留旧方法兼容
    setCharacters(data: CharacterListItem[]) {
      this.characters = data;
    },

    // [FID_P1_002] 更新当前活跃角色
    setActiveCharacter(character: CharacterListItem) {
      this.activeCarouselCharacter = character;
    }
  },
});
