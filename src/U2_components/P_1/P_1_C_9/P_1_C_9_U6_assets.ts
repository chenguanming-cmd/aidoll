// P_1_C_9_U6_assets.ts

export function useAssets() {
  const getImagePath = (imageName: string) => {
    if (!imageName || typeof imageName !== 'string') return '';

    // 如果是绝对路径或网络地址，直接返回
    if (imageName.startsWith('http') || imageName.startsWith('/')) {
      return imageName;
    }

    // ✅ 【修复】：检测 User_01.png，因为它已经被移动到了 P_12 目录
    // 如果图片名为 User_01.png，返回 P_12 下的路径
    if (imageName === 'User_01.png') {
      return `/static/images/P_12/${imageName}`;
    }

    // 其他未指定路径的图片，默认仍在 P_1 目录下查找
    return `/static/images/P_1/${imageName}`;
  };

  return {
    getImagePath,
  };
}