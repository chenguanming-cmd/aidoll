import { appNavigate } from '../../../U5_router/U5_router';

export function useRouter() {
  const goToChapter = (chapterId: string) => {
    appNavigate('P_x_C_y', { chapterId });
  };
  return {
    goToChapter,
  };
}