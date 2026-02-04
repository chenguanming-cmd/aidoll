// 文件路径: src/U4_stores/S_101/S_0_1.ts
import { defineStore } from 'pinia';
import {
  API_SendSmsCode,
  API_LoginByPhone,
  API_LoginByGoogle,
  API_LoginByTwitter
} from '@/U3_api/P_0/A_Auth';
// 假设全局路由工具位置
import { appNavigate } from '@/U5_router/U5_router';
import { emitLoginSuccess } from '@/U9_domain/DC/core/EventDispatcher';
import { getDefaultContext } from '@/U9_domain/DC/core/ContextProvider';
import { TelemetryReporter } from '@/U7_utils/TelemetryReporter';
import { FieldMapper } from '@/U7_utils/FieldMapper';
import { useFactStore } from '@/U4_stores/S_Fact/FactStore';

export const useS0_1Store = defineStore('S_0_1', {
  // 对应 FID_P0_001 ~ FID_P0_006
  state: () => ({
    phoneNumber: '',      // FID_P0_001
    verificationCode: '', // FID_P0_002
    isSendingCode: false, // FID_P0_003
    isLoggingIn: false,   // FID_P0_004
    phoneError: '',       // FID_P0_005
    loginError: '',       // FID_P0_006
    // 社交登录状态管理
    isSocialLoggingIn: false,
    // 验证码是否已发送（用于控制验证码输入框的启用）
    codeSent: false,
  }),

  getters: {
    // FID_P0_007: 发送按钮禁用逻辑
    isSendCodeDisabled: (state): boolean => {
      // 简单的格式校验：非空且符合数字格式
      return !/^\+?[1-9]\d{1,14}$/.test(state.phoneNumber);
    },

    // FID_P0_008: 登录按钮禁用逻辑
    isLoginDisabled: (state): boolean => {
      const phoneValid = /^\+?[1-9]\d{1,14}$/.test(state.phoneNumber);
      const codeValid = /^\d{6}$/.test(state.verificationCode); // 恢复为严格 6 位校验
      return !phoneValid || !codeValid;
    }
  },

  actions: {
    // 更新手机号
    updatePhoneNumber(val: string) {
      this.phoneNumber = val;
      this.phoneError = ''; // 用户重新输入时清除错误
    },

    // 更新验证码
    updateVerificationCode(val: string) {
      this.verificationCode = val;
      this.loginError = ''; // 用户重新输入时清除错误
    },

    // 清除所有错误
    clearErrors() {
      this.phoneError = '';
      this.loginError = '';
    },

    // 发送验证码 Action
    async sendCode() {
      if (this.isSendCodeDisabled) {
        this.phoneError = 'Invalid phone number format.';
        return false;
      }

      this.isSendingCode = true;
      this.phoneError = '';
      const t0 = typeof performance !== 'undefined' ? performance.now() : Date.now();
      let ok = false;

      try {
        const res = await API_SendSmsCode(this.phoneNumber);
        if (!res.success) {
          this.phoneError = res.message || 'Failed to send code.';
          return false;
        }
        // 发送成功，启用验证码输入框
        this.codeSent = true;
        ok = true;
        return true; // 发送成功
      } catch (e) {
        this.phoneError = 'Network error. Please try again.';
        return false;
      } finally {
        const dt = (typeof performance !== 'undefined' ? performance.now() : Date.now()) - t0;
        void TelemetryReporter.report({
          type: 'PERF',
          name: 'auth_send_code',
          status: ok ? 'success' : 'failure',
          data: { ok, dtMs: Number(dt.toFixed(2)) },
        });
        this.isSendingCode = false;
      }
    },

    // 手机号登录 Action
    async loginByPhone() {
      if (this.isLoginDisabled) return;

      const traceId = `login-${Date.now()}`;
      TelemetryReporter.setTraceId(traceId);
      TelemetryReporter.report({ type: 'CMD', name: 'A', status: 'running', data: { phone: this.phoneNumber } });

      this.isLoggingIn = true;
      this.loginError = '';
      const t0 = typeof performance !== 'undefined' ? performance.now() : Date.now();
      let ok = false;

      try {
        // [里程碑 1] 改造：不再直接调用 API，而是生成事实因 (Fact Event)
        // 1. 组装事实因数据
        // 使用 FieldMapper 将业务字段映射为标准 FID (Field ID)
        const payload = {
          [FieldMapper.P_0.phoneNumber]: this.phoneNumber,
          [FieldMapper.P_0.verificationCode]: this.verificationCode
        };

        const factEvent = {
          header: {
            traceId,
            timestamp: Date.now(),
            type: 'FACT' as const,
            domain: 'AUTH'
          },
          payload
        };

        // 2. 事实因落库与发布
        // 调用 FactStore 模拟写入 BE_SAGADAT 并发布到 Kafka
        const factStore = useFactStore();
        factStore.append(factEvent);

        console.log('[S_0_1] 登录事实因已发布 (Fact Published)', factEvent);
        TelemetryReporter.report({ type: 'EVT', name: 'E', status: 'fact_emitted' });
        ok = true;

        // 注意：此处不再直接跳转 P_1，也不直接处理成功/失败
        // 而是等待后续的“凭证因裁决”和“UI 响应监听”来驱动界面变化
        // 为了演示效果，暂时重置 loading 状态
        this.isLoggingIn = false;
        
      } catch (e) {
        this.loginError = 'An unexpected error occurred during fact emission.';
        console.error(e);
      } finally {
        const dt = (typeof performance !== 'undefined' ? performance.now() : Date.now()) - t0;
        void TelemetryReporter.report({
          type: 'PERF',
          name: 'auth_login_by_phone_fact_emit',
          status: ok ? 'success' : 'failure',
          data: { ok, dtMs: Number(dt.toFixed(2)) },
        });
        this.isLoggingIn = false;
      }
    },

    // Google 登录 Action
    async loginByGoogle() {
      if (this.isLoggingIn || this.isSocialLoggingIn) return;
      this.isSocialLoggingIn = true;
      const t0 = typeof performance !== 'undefined' ? performance.now() : Date.now();
      let ok = false;
      try {
        const res = await API_LoginByGoogle();
        if (res.success) {
          ok = true;
          emitLoginSuccess(getDefaultContext());
          appNavigate('P_1');
        }
      } catch (e) {
        console.error('Google login error:', e);
        this.loginError = '*Google Login failed';
      } finally {
        const dt = (typeof performance !== 'undefined' ? performance.now() : Date.now()) - t0;
        void TelemetryReporter.report({
          type: 'PERF',
          name: 'auth_login_google',
          status: ok ? 'success' : 'failure',
          data: { ok, dtMs: Number(dt.toFixed(2)) },
        });
        this.isSocialLoggingIn = false;
      }
    },

    // Twitter 登录 Action
    async loginByTwitter() {
      if (this.isLoggingIn || this.isSocialLoggingIn) return;
      this.isSocialLoggingIn = true;
      const t0 = typeof performance !== 'undefined' ? performance.now() : Date.now();
      let ok = false;
      try {
        const res = await API_LoginByTwitter();
        if (res.success) {
          ok = true;
          emitLoginSuccess(getDefaultContext());
          appNavigate('P_1');
        }
      } catch (e) {
        console.error('Twitter login error:', e);
        this.loginError = '*Twitter Login failed';
      } finally {
        const dt = (typeof performance !== 'undefined' ? performance.now() : Date.now()) - t0;
        void TelemetryReporter.report({
          type: 'PERF',
          name: 'auth_login_twitter',
          status: ok ? 'success' : 'failure',
          data: { ok, dtMs: Number(dt.toFixed(2)) },
        });
        this.isSocialLoggingIn = false;
      }
    }
  }
});
