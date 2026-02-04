import { defineStore } from 'pinia';

// 定义一个接口来描述我们的章节数据结构
interface Act {
  villainImgUrl: string;
  heroineImgUrl: string;
  actTitle: string;
}

// 定义 store
export const useScriptStore = defineStore('script', {
  state: () => ({
    scriptTitle: '' as string,
    selectedAct: null as Act | null,
  }),
  actions: {
    // P_4 页面将调用这个 action 来设置用户的选择
    setCurrentSelection(payload: { scriptTitle: string; selectedAct: Act }) {
      this.scriptTitle = payload.scriptTitle;
      this.selectedAct = payload.selectedAct;
    },
  },
});