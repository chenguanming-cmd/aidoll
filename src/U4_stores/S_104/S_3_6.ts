import { defineStore } from 'pinia';

export const useS3_6Store = defineStore('S_3_6', {
  state: () => ({
    isRedHeatVisible: false,
  }),
  getters: {
    redHeat: (state) => state.isRedHeatVisible,
  },
  actions: {
    showRedHeat(visible: boolean) {
      this.isRedHeatVisible = visible;
    },
  },
});