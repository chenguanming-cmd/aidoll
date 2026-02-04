import { defineStore } from 'pinia';

export interface IOption {
  lineId: string;
  text: string;
  jumpsTo: string;
  requiredAttr?: number;
}

export const useS104_UIStateStore = defineStore('S104_UIState', {
  state: () => ({
    storyImage: { src: '/static/images/P_3/P_3_E_24.png', visible: true },
    playerDialogue: { visible: false, dialogue: { imageUrl: '', name: '', text: '' } },
    heroineDialogue: { visible: false, dialogue: { imageUrl: '', name: '', text: '' } },
    antagonistDialogue: { visible: false, dialogue: { imageUrl: '', name: '', text: '' } },
    narratorDialogue: { visible: false, text: '' },
    playerChoice: { visible: false, playerName: '', options: [] as IOption[] },
    branchChoice: { visible: false, question: '', options: [] as IOption[] },
    plotQuestion: { visible: false, questionData: { questionText: '', options: [] }, beatNo: '' },
    chapterTitle: { visible: false, title: '', subtitle: '' },
    actTransition: { visible: false, options: [] },
    isChapterSelectionVisible: false,
    isBlushingEffectVisible: false,
    chatButton: { visible: true },

    // 控制页面转场时的渐黑遮罩层
    isPageFading: false
  }),

  getters: {
    getIsChapterSelectionVisible: (state) => state.isChapterSelectionVisible,
  },

  actions: {
    // 隐藏所有浮层，但不清空背景图（用于剧情连续播放时）
    hideAll() {
      this.playerDialogue.visible = false;
      this.heroineDialogue.visible = false;
      this.antagonistDialogue.visible = false;
      this.narratorDialogue.visible = false;
      this.playerChoice.visible = false;
      this.branchChoice.visible = false;
      this.plotQuestion.visible = false;
      this.chapterTitle.visible = false;
      this.actTransition.visible = false;
      this.isBlushingEffectVisible = false;
    },

    // [新增] 强制重置所有状态（用于章节跳转/重新开始）
    // 这将解决“选项堆积”问题
    resetState() {
      this.hideAll();
      // 清空所有选项数组，防止残留
      this.playerChoice.options = [];
      this.branchChoice.options = [];
      this.plotQuestion.questionData.options = [];
      this.actTransition.options = [];

      // 保持 chatButton 默认状态
      this.chatButton.visible = true;

      // 如果需要，可以在这里重置背景图为黑色或加载图，防止闪烁上一章的图
      // this.storyImage = { src: '', visible: false }; 
    },

    // [新增] 单独更新背景图（用于 StoryController 预加载背景）
    updateBackground(src: string) {
      if (src && this.storyImage.src !== src) {
        this.storyImage = { src: src, visible: true };
      }
    },

    setChapterSelectionVisible(visible: boolean) {
      this.isChapterSelectionVisible = visible;
    },

    // 设置页面渐隐状态
    setPageFading(isFading: boolean) {
      this.isPageFading = isFading;
    },

    // [新增] 设置分支选择可见性
    setBranchChoiceVisible(visible: boolean) {
      this.branchChoice.visible = visible;
    },

    // [新增] 设置分支选择数据
    setBranchChoiceData(data: { question: string; options: any[] }) {
      this.branchChoice.question = data.question;
      this.branchChoice.options = data.options;
    }
  },
});