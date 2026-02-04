import { appNavigate } from '../../../U5_router/U5_router';

export function useRouter() {
  const navigateToChapter = (chapterId: string | number) => {
    console.log(`Navigating to chapter: ${chapterId}`);
    appNavigate('StoryPlayer', { chapterId: chapterId });
  };

  return {
    navigateToChapter,
  };
}