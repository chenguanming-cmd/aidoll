// 文件路径: src/U3_api/P_0/A_Auth.ts

// 1. 引入我们在 U7_utils 中定义的映射工具和配置
import { FieldMapper, mapToFid } from '@/U7_utils/FieldMapper';

// 基础响应接口
export interface IApiResponse<T = any> {
  success: boolean;
  message?: string;
  data?: T;
}

// 登录成功返回的数据模型
export interface ILoginData {
  token: string;
  userInfo: {
    id: string;
    userName: string;
    email?: string;
    screenName?: string;
    avatar?: string;
  };
}

/**
 * [API] 发送短信验证码
 * 对应需求: B-183 (双向绑定，用于发送验证码)
 */
export async function API_SendSmsCode(phoneNumber: string): Promise<IApiResponse<void>> {
  // 1. 准备原始业务数据 (保持代码可读性)
  const businessData = {
    phoneNumber: phoneNumber
  };

  // 2. [关键步骤] 使用 mapToFid 将字段转换为 FID
  // 依据 FieldMapper.P_0 配置: phoneNumber -> FID_P0_001
  const payload = mapToFid(businessData, FieldMapper.P_0);

  // 打印日志方便调试，查看实际发送的数据是否已编码
  console.log(`[API] Sending SMS code. Transmitting Payload:`, payload);
  // 预期输出: { "FID_P0_001": "13800..." }

  // 模拟网络延迟
  await new Promise(resolve => setTimeout(resolve, 1000));

  // 模拟成功
  return { success: true, message: 'Verification code sent.' };
}

/**
 * [API] 手机号验证码登录
 * 对应需求: B-185 (双向绑定，用于登录验证)
 */
export async function API_LoginByPhone(phoneNumber: string, code: string): Promise<IApiResponse<ILoginData>> {
  // 1. 准备原始业务数据
  // 注意：这里的键名必须与 FieldMapper.P_0 中的键名一致
  // CSV定义中 FID_P0_002 对应的字段名是 verificationCode，所以这里要将参数 code 赋值给 verificationCode
  const businessData = {
    phoneNumber: phoneNumber,
    verificationCode: code
  };

  // 2. [关键步骤] 映射为 FID 数据包
  // 依据 FieldMapper.P_0 配置:
  // phoneNumber      -> FID_P0_001
  // verificationCode -> FID_P0_002
  const payload = mapToFid(businessData, FieldMapper.P_0);

  console.log(`[API] Logging in with phone. Transmitting Payload:`, payload);
  // 预期输出: { "FID_P0_001": "...", "FID_P0_002": "..." }

  await new Promise(resolve => setTimeout(resolve, 1500));

  // 模拟逻辑：验证码为 123456 时成功
  // (注意：真实后端收到的将是 FID，后端返回的数据通常也是业务字段，这里Mock数据暂不涉及FID返回映射)
  if (code === '123456') {
    return {
      success: true,
      data: {
        token: 'mock-jwt-token-phone',
        userInfo: { id: 'u_001', userName: 'Mobile User' }
      }
    };
  } else {
    // 模拟失败
    return { success: false, message: '*Login failed (Invalid Code)' };
  }
}

/**
 * [API] Google 登录
 */
export async function API_LoginByGoogle(): Promise<IApiResponse<ILoginData>> {
  console.log('[API] Initiating Google Login...');
  // 如果第三方登录也需要传递 FID 参数（如 ID Token），同样使用 mapToFid 转换
  await new Promise(resolve => setTimeout(resolve, 1500));

  const isSuccess = Math.random() > 0.2; // 80% 成功率
  if (isSuccess) {
    return {
      success: true,
      data: {
        token: 'mock-google-token',
        userInfo: { id: 'u_002', userName: 'Google User', email: 'test@gmail.com' }
      }
    };
  } else {
    // 抛出错误或返回失败状态，由 Store 捕获
    throw new Error('User cancelled login or login failed.');
  }
}

/**
 * [API] Twitter 登录
 */
export async function API_LoginByTwitter(): Promise<IApiResponse<ILoginData>> {
  console.log('[API] Initiating Twitter Login...');
  await new Promise(resolve => setTimeout(resolve, 1500));

  const isSuccess = Math.random() > 0.2;
  if (isSuccess) {
    return {
      success: true,
      data: {
        token: 'mock-twitter-token',
        userInfo: { id: 'u_003', userName: 'Twitter User', screenName: '@tester' }
      }
    };
  } else {
    throw new Error('User cancelled login or login failed.');
  }
}