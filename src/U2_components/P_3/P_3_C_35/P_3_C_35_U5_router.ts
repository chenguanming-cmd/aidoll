import { appNavigate } from '../../../U5_router/U5_router';

export function useRouter() {
  const navigateToPage = (pageId: string) => {
    // This function is for routing based on conditions met in the parent component.
    appNavigate(pageId);
  };

  return {
    navigateToPage,
  };
}