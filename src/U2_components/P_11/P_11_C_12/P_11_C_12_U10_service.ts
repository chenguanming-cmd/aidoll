// P_11_C_12_U10_service.ts
import { useShareStore } from './P_11_C_12_U4_store';
// [修正] 引入 API 层
import { fetchShareData } from './P_11_C_12_U3_api';

export const P_11_C_12_U10_service = {
  /**
   * 触发分享逻辑：调用 API 获取数据并打开弹窗
   */
  async openSharePopup() {
    const { state } = useShareStore();

    console.log('[Service] 正在请求分享数据...');

    try {
      // 1. [修正] 调用 API 层获取数据
      // 这里通过 await 等待数据返回
      const data = await fetchShareData();

      // 2. 更新数据到 Store
      state.shareData = data;

      // 3. 打开弹窗
      state.isSharePopupVisible = true;
      
      console.log('[Service] 数据获取成功，弹窗已打开');
      
    } catch (error) {
      console.error('[Service] 获取分享数据失败', error);
      // 这里可以添加错误处理逻辑，例如提示用户
    }
  },

  /**
   * 关闭分享弹窗
   */
  closeSharePopup() {
    const { state } = useShareStore();
    state.isSharePopupVisible = false;
  }
};