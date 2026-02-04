import { appNavigate } from '../../../U5_router/U5_router';

export function useComponentRouter() {
  const navigateTo = (componentId: string) => {
    appNavigate(componentId);
  };

  return {
    navigateTo,
  };
}