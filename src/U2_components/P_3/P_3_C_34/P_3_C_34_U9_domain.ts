import { useStore } from './P_3_C_34_U4_store';

export function useStoryDomain() {
  const { chapters, currentChapterStatus, fetchChapters, validateChapter } = useStore();

  const getChapterList = () => {
    if (!chapters.value || chapters.value.length === 0) {
      fetchChapters();
    }
    return chapters;
  };

  const checkChapterAccess = async (chapterId: string | number) => {
    await validateChapter(chapterId);
    return currentChapterStatus;
  };

  return {
    getChapterList,
    checkChapterAccess,
  };
}