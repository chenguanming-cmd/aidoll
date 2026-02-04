import { AuthDomain } from '../../../U9_domain/P_0/AuthDomain';

export async function handleTwitterLogin() {
  try {
    // 调用全局统一的 Mock 数据/API [cite: 123]
    const result = await AuthDomain.loginByTwitter();
    
    if (result.success) {
        return result.data;
    } else {
        throw new Error(result.message);
    }
  } catch (error) {
    throw error;
  }
}