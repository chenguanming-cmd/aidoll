import { ref, computed } from 'vue';
import { fetchChaptersApi, validateChapterApi } from './P_3_C_33_U3_api';

const state = {
  chapters: ref(null),
  isLoading: ref(false),
  currentChapterStatus: ref(null),
};

const actions = {
  async fetchChapters() {
    state.isLoading.value = true;
    try {
      const response = await fetchChaptersApi();
      if (response.success) {
        state.chapters.value = response.data;
      }
    } catch (error) {
      console.error('Failed to fetch chapters:', error);
    } finally {
      state.isLoading.value = false;
    }
  },
  async validateChapter(payload: { id: string }) {
    try {
      const response = await validateChapterApi(payload);
      if (response.success) {
        state.currentChapterStatus.value = response.data;
      }
    } catch (error) {
      console.error('Failed to validate chapter:', error);
    }
  },
};

export function useStore() {
  return {
    chapters: computed(() => state.chapters.value),
    isLoading: computed(() => state.isLoading.value),
    currentChapterStatus: computed(() => state.currentChapterStatus.value),
    ...actions,
  };
}