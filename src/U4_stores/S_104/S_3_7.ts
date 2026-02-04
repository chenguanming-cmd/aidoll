import { defineStore } from 'pinia';

export const useS3_7Store = defineStore('S_3_7', {
  state: () => ({
    previewAnswer: null as string | null,
  }),
  getters: {
    getPreviewAns: (state) => state.previewAnswer,
  },
  actions: {
    choosePreviewAnswer(answerId: string) {
      this.previewAnswer = answerId;
      // 调用 Domain 控制器处理回答并推进剧情
      // storyController.handlePreviewAnswer(answerId);
    },
  },
});