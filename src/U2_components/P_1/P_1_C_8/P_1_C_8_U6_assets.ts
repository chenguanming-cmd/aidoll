// P_1_C_8_U6_assets.ts

// VIP 图标路径保持在 P_1，未收到移动通知，保持原样
export const vipIconPath = '/static/images/P_1/User_Vip.png';
export const goldVipIconPath = '/static/images/P_1/User_GoldVip.png';

export function useAssets() {
  const getImagePath = (assetName: string) => {
    return `/static/images/P_1/${assetName}.png`;
  };

  return {
    getImagePath,
  };
}