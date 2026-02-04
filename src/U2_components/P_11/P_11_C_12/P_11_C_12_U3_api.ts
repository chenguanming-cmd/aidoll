// P_11_C_12_U3_api.ts
import { IShareData } from './P_11_C_12_inside_Obj';

/**
 * 获取分享所需的数据
 * 在真实场景中，这里会使用 uni.request 或 axios 调用后端接口
 */
export async function fetchShareData(): Promise<IShareData> {
  // 模拟网络延迟
  await new Promise((resolve) => setTimeout(resolve, 300));

  // 模拟后端返回的数据
  // 这里的 mockCollectibleId 可以是参数传入，为了演示简单直接写死或随机生成
  const mockCollectibleId = 'item-' + Math.floor(Math.random() * 1000);
  const mockShareLink = `https://aidoll.example.com/share/collectible/${mockCollectibleId}`;

  return {
    // 模拟：使用一张高质量的藏品图作为分享图
    imageUrl: 'https://placehold.co/300x450/682958/ffffff?text=Rare+Item',
    
    // 模拟：生成对应的二维码链接
    qrCodeUrl: `https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${encodeURIComponent(mockShareLink)}`,
    
    // 模拟：分享链接
    shareUrl: mockShareLink,
    
    // 模拟：激励文案
    rewardText: '成功分享【限定藏品】，立即获得 100 积分奖励！',
  };
}