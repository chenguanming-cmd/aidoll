export function useAssets() {
  const getIconPath = (iconName: string) => {
    return `/static/images/P_1/${iconName}.png`;
  };
  
  return {
    getIconPath,
  };
}