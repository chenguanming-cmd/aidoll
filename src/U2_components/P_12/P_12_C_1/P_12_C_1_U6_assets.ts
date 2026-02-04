export function useAssets() {
  const getImagePath = (path: string) => {
    // 简单透传，或根据需要添加 base URL
    return path;
  };

  return {
    getImagePath,
  };
}