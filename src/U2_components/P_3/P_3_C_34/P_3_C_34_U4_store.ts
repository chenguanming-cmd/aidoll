import { ref, computed } from 'vue';
import { getStoryChaptersApi, validateChapterAccessApi } from './P_3_C_34_U3_api';

const state = {
  chapters: ref([]),
  isLoading: ref(false),
  currentChapterStatus: ref(null),
};

const actions = {
  async fetchChapters() {
    state.isLoading.value = true;
    const { success, data } = await getStoryChaptersApi();
    if (success) {
      state.chapters.value = data;
    }
    state.isLoading.value = false;
  },
  async validateChapter(chapterId: string | number) {
    const { success, data } = await validateChapterAccessApi(chapterId);
    if (success) {
      state.currentChapterStatus.value = data;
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