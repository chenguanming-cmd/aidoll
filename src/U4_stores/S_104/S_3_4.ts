import { defineStore } from 'pinia';

export const useS3_4Store = defineStore('S_3_4', {
  state: () => ({
    playerLine: null as any,
  }),
  getters: {
    getPlayerLine: (state) => state.playerLine,
  },
  actions: {
    choosePlayerOption(optionId: string) {
      // 调用 Domain 控制器处理选项逻辑
      // const resultingLine = storyController.makePlayerChoice(optionId);
      // this.playerLine = resultingLine;
    },
  },
});