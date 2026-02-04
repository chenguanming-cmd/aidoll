import { appNavigate } from '../../../U5_router/U5_router';

export function useNavigation() {
  const navigateToSomeplace = (place: string) => {
    console.log(`Navegación solicitada a: ${place}, pero no implementada para este componente.`);
  };

  return {
    navigateToSomeplace,
  };
}