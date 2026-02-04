import { defineStore } from 'pinia';
import { useS3_1Store } from './S_3_1';

type AutoplayMode = 'off' | 'x1' | 'x2';

export const useS3_2Store = defineStore('S_3_2', {
  state: () => ({
    autoMode: 'x1' as AutoplayMode, // 默认进入页面即播放
  }),
  getters: {
    getAutoMode: (state) => state.autoMode,
  },
  actions: {
    // ✨ 核心修正：这个 action 现在非常纯粹
    toggleAutoPlay() {
      const modes: AutoplayMode[] = ['off', 'x1', 'x2'];
      const wasOff = this.autoMode === 'off';
      const currentIndex = modes.indexOf(this.autoMode);
      const nextIndex = (currentIndex + 1) % modes.length;
      
      // 1. 只负责更新自己的状态
      this.autoMode = modes[nextIndex];

      // 2. 如果是从 'off' 状态切换到播放状态，则“唤醒”控制器
      if (wasOff && this.autoMode !== 'off') {
          const storyController = useS3_1Store();
          storyController.resumePlayback();
      }
    },
  },
});