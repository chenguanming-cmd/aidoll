import { useSnapshotStore } from '@/U4_stores/S_Snapshot/SnapshotStore';
import { appNavigate } from '@/U5_router/U5_router';
import { emitLoginSuccess } from '@/U9_domain/DC/core/EventDispatcher';
import { getDefaultContext } from '@/U9_domain/DC/core/ContextProvider';

// 模拟的 UI 响应器
// 职责：监听 SnapshotStore 的变化 -> 驱动 UI 路由跳转、弹窗提示等

export class AuthResponder {
  private static instance: AuthResponder;
  private isListening = false;
  private lastHandledUserId: string | null = null;
  private lastHandledToken: string | null = null;

  private constructor() {}

  static getInstance(): AuthResponder {
    if (!AuthResponder.instance) {
      AuthResponder.instance = new AuthResponder();
    }
    return AuthResponder.instance;
  }

  /**
   * 启动响应器
   */
  start() {
    if (this.isListening) return;

    const snapshotStore = useSnapshotStore();
    
    // 启动快照同步逻辑 (SnapshotStore 内部监听 VoucherStore)
    snapshotStore.startSync();

    // 监听快照变化，驱动 UI
    snapshotStore.$subscribe((mutation, state) => {
      // 检查登录状态变化
      if (state.isLoggedIn) {
        this.handleLoginSuccess(state);
      } else if (state.lastError) {
        this.handleLoginFailure(state);
      }
    });

    this.isListening = true;
    console.log('[Auth Responder] Started listening to Snapshot...');
  }

  private handleLoginSuccess(state: any) {
    const userId = (state && state.userId) ? String(state.userId) : null;
    const token = (state && state.token) ? String(state.token) : null;
    if (userId && token && this.lastHandledUserId === userId && this.lastHandledToken === token) return;
    this.lastHandledUserId = userId;
    this.lastHandledToken = token;

    // 只有当不仅 isLoggedIn 为 true，且确实是刚发生的动作时才跳转
    // 这里简单处理：直接跳转。真实场景可能需要防止重复跳转。
    console.log('[Auth Responder] Detecting login success, navigating to P_1...');
    
    try {
      const snapshotStore = useSnapshotStore();
      void snapshotStore.syncKeychain('LOGIN_SUCCESS');
      void snapshotStore.syncConfig('LOGIN_SUCCESS');
    } catch { }

    emitLoginSuccess(getDefaultContext());
    appNavigate('P_1');
  }

  private handleLoginFailure(state: any) {
    console.log('[Auth Responder] Detecting login failure:', state.lastError);
    // 这里可以触发一个全局 Toast 或者更新 UI Store 的 error 字段
    // 由于 S_0_1 已经解耦，我们可能需要一个全局 UI 状态来显示错误，
    // 或者 S_0_1 也监听 SnapshotStore 来更新自己的 error 状态。
  }
}
