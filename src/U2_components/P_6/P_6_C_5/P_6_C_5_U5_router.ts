const appNavigate = (componentId: string) => {
  console.log(`Navigating to component: ${componentId}`);
};

export function useRouter() {
  const navigateTo = (componentId: string) => {
    appNavigate(componentId);
  };
  
  return {
    navigateTo,
  };
}