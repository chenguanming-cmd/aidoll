// 来源：旧框架的 src/services/FunTimeAPIClient.ts
// 职责：提供一个全局共享的、底层的 API 请求客户端。
// 变化：基本不变，只是作为新框架的基础设施。

import { FieldMapper, mapFromFid, mapToFid } from '@/U7_utils/FieldMapper';

// ... (APP_ID 和 BASE_URL 的定义保持不变) ...
const APP_ID: string = '2154411f-a9a1-451e-9b92-d8db15037faf';
const BASE_URL: string = 'https://pie.funtimepb.com';

export interface APIResponse<T = Record<string, any>> {
  status: number;
  message?: string;
  funTimeID?: string;
  matchID?: string;
  Data?: T;
  [key: string]: any;
}

class ApiClient {
  constructor(
    private readonly baseURL: string = BASE_URL,
    private readonly appID: string = APP_ID
  ) {
    console.info(`[ApiClient] Initialized with baseURL: ${this.baseURL}`);
  }

  private async request<T = any>(path: string, payload: Record<string, any>): Promise<APIResponse<T>> {
    const url = `${this.baseURL}${path}`;
    
    // 逻辑完全保留：自动从本地存储注入 FunTimeID
    const authStorage = uni.getStorageSync('auth'); // 假设auth信息存在 'auth' key下
    const funTimeIDFromStorage = authStorage ? authStorage.funTimeID : null;

    const data = {
      APPID: this.appID,
      ...(funTimeIDFromStorage && { FunTimeID: funTimeIDFromStorage }),
      ...payload,
    };

    console.log(`[ApiClient] Sending POST request to ${url}`, data);

    return new Promise((resolve, reject) => {
      uni.request({
        url,
        method: 'POST',
        header: { 'Content-Type': 'application/json' },
        data,
        dataType: 'json',
        timeout: 10000,
        success: (res) => {
          console.log(`[ApiClient] Received response from ${url}`, { status: res.statusCode, data: res.data });
          if (res.statusCode >= 200 && res.statusCode < 300) {
            resolve(res.data as APIResponse<T>);
          } else {
            reject(new Error(`HTTP Error ${res.statusCode}`));
          }
        },
        fail: (err) => {
          console.error(`[ApiClient] Request failed for ${url}`, err);
          reject(new Error(`Network request failed: ${err.errMsg}`));
        }
      });
    });
  }

  public async post<T = any>(path: string, body: Record<string, any>): Promise<APIResponse<T>> {
    try {
      const resp = await this.request<T>(path, body);
      // 核心业务状态判断逻辑保留
      if (resp.status < 0) {
        throw new Error(resp.message || `API Error with status ${resp.status}`);
      }
      return resp;
    } catch (error) {
      // 向上抛出，由 control 层处理
      throw error;
    }
  }

  public async postFid<T = any>(path: string, moduleId: string, businessBody: Record<string, any>): Promise<APIResponse<T>> {
    const mapping = (FieldMapper as any)?.[moduleId] as Record<string, string> | undefined;
    const encoded = mapping ? mapToFid(businessBody ?? {}, mapping) : (businessBody ?? {});
    return this.post<T>(path, encoded);
  }

  public async postFidDecoded<T = any>(
    path: string,
    moduleId: string,
    businessBody: Record<string, any>,
    decodeModuleId?: string
  ): Promise<APIResponse<T>> {
    const resp = await this.postFid<T>(path, moduleId, businessBody);
    const dmid = String(decodeModuleId || '').trim();
    if (!dmid) return resp;

    const mapping = (FieldMapper as any)?.[dmid] as Record<string, string> | undefined;
    if (!mapping) return resp;

    const data = (resp as any)?.Data;
    if (data && typeof data === 'object') {
      (resp as any).Data = mapFromFid(data as any, mapping) as any;
    }
    return resp;
  }
}

// 导出单例
export const apiClient = new ApiClient();
