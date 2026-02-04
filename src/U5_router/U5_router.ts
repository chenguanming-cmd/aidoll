// 文件路径: D:/00.前端代码/Aidoll20250710/U5_router/U5_router.ts

import { navigationMap } from './U5_map';
import { dispatch } from '@/U9_domain/DC/core/EventDispatcher';
import { getDefaultContext } from '@/U9_domain/DC/core/ContextProvider';

/**
 * 将一个对象转换成 URL 查询字符串的辅助函数
 * @param obj - e.g., { key: 'value' }
 * @returns e.g., "?key=value"
 */
function objectToQueryString(obj?: Record<string, any>): string {
  if (!obj || Object.keys(obj).length === 0) {
    return '';
  }
  const queryString = Object.keys(obj)
    .map(key => `${encodeURIComponent(key)}=${encodeURIComponent(obj[key])}`)
    .join('&');
  return `?${queryString}`;
}

/**
 * 全局应用导航函数
 * @param componentId - 触发导航的组件ID
 * @param params - (可选) 需要附加到URL上的查询参数对象
 */
export function appNavigate(componentId: string, params?: Record<string, any>) {
  const targetPageId = navigationMap[componentId];

  if (!targetPageId) {
    console.warn(`未在 navigationMap 中找到组件ID "${componentId}" 的导航目标。`);
    return;
  }

  if (targetPageId === 'GO_BACK') {
    uni.navigateBack();
  } else if (targetPageId === 'EXTERNAL_LINK') {
    console.warn(`组件 "${componentId}" 触发了一个外部链接/弹窗操作。请自行实现。`);
  } else {
    const queryString = objectToQueryString(params);
    
    // [最终修正] 采用您项目原始的 URL 路径格式，并附加查询字符串
    const url = `/U1_pages/${targetPageId}${queryString}`;

    console.log(`[U5_router] Navigating to: ${url}`); // 新增一个日志，方便调试

    try {
      const ctx = getDefaultContext();
      dispatch('routeEnter', ctx, { pageCode: targetPageId });
    } catch {}

    uni.navigateTo({
      url: url,
      fail: (err) => {
        // 这里的行号可能会因为新增的 console.log 而改变
        console.error(`导航到 ${url} 失败`, err);
      }
    });
  }
}