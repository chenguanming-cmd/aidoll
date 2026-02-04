import { appNavigate } from '../../../U5_router/U5_router';

export function useRouter() {
  const navigateTo = (route: string) => {
    appNavigate(route);
  };
  return {
    navigateTo,
  };
}