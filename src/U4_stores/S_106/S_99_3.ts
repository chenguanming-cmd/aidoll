// 文件路径: src/U4_stores/S_106/S_99_3.ts
// (系统提示)

import { defineStore } from 'pinia';
// 如果有系统相关的API，如提交反馈，需引入：import { API_SubmitFeedback } from '@/U3_api/P_99/A_Common';

export const useS99_3Store = defineStore('S_99_3', {
  state: () => ({
    // [FID_P99_C16_001]
    visible: false,
    // [FID_P99_C16_002]
    title: '',
    // [FID_P99_C16_003]
    buttonText: 'OK',
    // [FID_P99_C16_004]
    imageUrl: '',
    
    // 记录点击按钮后的回调动作类型
    actionType: 'close' as 'close' | 'feedback'
  }),

  actions: {
    // 打开系统弹窗
    openSysDialog(payload: { title: string; buttonText?: string; imageUrl?: string; action?: 'close' | 'feedback' }) {
      this.title = payload.title;
      this.buttonText = payload.buttonText || 'OK';
      this.imageUrl = payload.imageUrl || '';
      this.actionType = payload.action || 'close';
      this.visible = true;
    },

    closeSysDialog() {
      this.visible = false;
    },

    // 处理系统弹窗按钮点击
    handleSysAction() {
      if (this.actionType === 'feedback') {
        console.log('[Store S_99_3] Redirecting to Feedback page...');
        // 实际逻辑中可能调用路由跳转或打开反馈组件
      }
      this.closeSysDialog();
    }
  }
});
