import { appNavigate } from '../../../U5_router/U5_router';

export function useU5Router() {
  const navigateTo = (pageId: string) => {
    appNavigate(pageId);
  };

  return {
    navigateTo,
  };
}