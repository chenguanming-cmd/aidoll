// 文件路径: src/U4_stores/S_101/S_18_1.ts
import { defineStore } from 'pinia';
import { API_SubmitSupportTicket, ISupportTicketData } from '@/U3_api/P_18/A_Support';

export const useS18_1Store = defineStore('S_18_1', {
  state: () => ({
    // 表单数据，对应各个组件的输入值
    formData: {
      // [FID_P18_C1_001] 订单编号
      orderId: '',
      // [FID_P18_C2_001] 问题描述
      issueDescription: '',
      // [FID_P18_C3_001] 邮箱
      email: '',
      // [FID_P18_C4_001] 手机号
      phone: '',
      // [FID_P18_C5_001] 备注
      remarks: '',
    },

    // [FID_P18_C6_001] 错误消息内容
    validationError: null as string | null,

    // [FID_P18_C7_001] 提交中状态
    isSubmitting: false,
  }),

  actions: {
    // 初始化/重置表单
    resetForm(initialOrderId: string = '') {
      this.formData.orderId = initialOrderId;
      this.formData.issueDescription = '';
      this.formData.email = '';
      this.formData.phone = '';
      this.formData.remarks = '';
      this.validationError = null;
      this.isSubmitting = false;
    },

    // 校验表单逻辑
    validateForm(): boolean {
      const { orderId, issueDescription, email, phone } = this.formData;

      // [修复] 添加 null/undefined 检查，避免 trim() 错误
      if (!orderId || !orderId.trim()) {
        this.validationError = 'Order id is incorrect'; // [FID_P18_C1_002] 相关逻辑
        return false;
      }
      if (!issueDescription || !issueDescription.trim()) {
        this.validationError = 'The part with * cannot be empty.'; // [FID_P18_C2_002] 相关逻辑
        return false;
      }
      if (!email || !email.trim()) {
        this.validationError = 'Please enter email address'; // [FID_P18_C3_002] 相关逻辑
        return false;
      }
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        this.validationError = 'Please enter the correct email address';
        return false;
      }
      if (!phone || !phone.trim()) {
        this.validationError = 'Please enter phone number'; // [FID_P18_C4_002] 相关逻辑
        return false;
      }
      const phoneRegex = /^[+]?[0-9\s-()]{7,20}$/;
      if (!phoneRegex.test(phone)) {
        this.validationError = 'Please enter correct phone number';
        return false;
      }

      this.validationError = null;
      return true;
    },

    // 提交动作
    async validateAndSubmit(): Promise<boolean> {
      if (!this.validateForm()) {
        return false;
      }

      this.isSubmitting = true;
      try {
        const payload: ISupportTicketData = {
          orderId: this.formData.orderId,
          issue: this.formData.issueDescription,
          email: this.formData.email,
          phone: this.formData.phone,
          remarks: this.formData.remarks,
        };

        const result = await API_SubmitSupportTicket(payload);

        if (result.success) {
          // 提交成功，清理状态
          return true;
        } else {
          this.validationError = result.msg || 'Submission failed';
          return false;
        }
      } catch (error) {
        console.error(error);
        this.validationError = 'Submission failed, please try again';
        return false;
      } finally {
        this.isSubmitting = false;
      }
    }
  }
});