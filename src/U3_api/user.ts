// 文件路径: src/U3_api/User/user.ts (或 src/U3_api/P_12/user.ts)

import type { UserProfile, UserNotification } from '@/U4_stores/user';
import { FieldMapper, mapToFid } from '@/U7_utils/FieldMapper';

// [API] 获取用户信息
export async function callFetchUserData(): Promise<UserProfile> {
  console.log('API: Fetching user data...');
  // GET 请求无参数需映射
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        username: '玩家12345',
        avatarUrl: 'User_01.png', // 对应 P_1_C_9
        diamondCount: 1200,
        // [FID_P1_C8_002] 新增 VIP 字段供 P_1_C_8 使用
        vipLevel: 'gold', 
      });
    }, 500);
  });
}

// [API] 获取通知
export async function callFetchUserNotifications(): Promise<UserNotification[]> {
  // GET 请求无参数需映射
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([
        { id: 1, message: 'Welcome to Sweet Travel!' }
      ]);
    }, 300);
  });
}

/**
 * [API] 更新用户名
 * 修改：应用字段映射
 */
export async function callUpdateUsername(newName: string): Promise<boolean> {
  // 1. 准备业务数据
  const businessData = {
    username: newName // 使用业务字段名 'username'
  };

  // 2. 映射为 FID
  // 使用 P_1_C_8 (首页用户信息) 的映射规则: username -> FID_P1_C8_001
  // 或者使用 P_12_C_2 (个人中心编辑) 的映射规则: value -> FID_P12_C2_001
  // 这里选择 P_1_C_8 作为主要的全局用户身份标识
  const payload = mapToFid(businessData, FieldMapper.P_1_C_8);

  console.log(`[API] Updating username. Transmitting Payload:`, payload);
  // 预期输出: { "FID_P1_C8_001": "newName" }

  return new Promise((resolve) => {
    setTimeout(() => resolve(true), 300);
  });
}

/**
 * [API] 更新头像
 * 修改：应用字段映射
 */
export async function callUpdateAvatar(newAvatarUrl: string): Promise<boolean> {
  // 1. 准备业务数据
  // 注意：P_1_C_9 中定义的字段是 'imageUrl' (FID_P1_C9_002) 或 'src' (FID_P1_C9_001)
  // 假设后端接收的是 imageUrl
  const businessData = {
    imageUrl: newAvatarUrl 
  };

  // 2. 映射为 FID
  // 使用 P_1_C_9 (首页头像) 的映射规则: imageUrl -> FID_P1_C9_002
  const payload = mapToFid(businessData, FieldMapper.P_1_C_9);

  console.log(`[API] Updating avatar. Transmitting Payload:`, payload);
  // 预期输出: { "FID_P1_C9_002": "/path/to/avatar.png" }

  return new Promise((resolve) => {
    setTimeout(() => resolve(true), 300);
  });
}