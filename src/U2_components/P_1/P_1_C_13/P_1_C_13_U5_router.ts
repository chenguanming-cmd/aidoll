export function useNavigation() {
  const navigateTo = (componentId: string) => {
    console.log(`Navegación no configurada para ${componentId}`);
  };

  return {
    navigateTo,
  };
}