// Auth Renderer (JS Render DC)
// 从 WASM 读取状态并根据状态执行 UI 渲染

import { AuthEvents } from '../events/AuthEvents';
import { SysEvents } from '../events/SysEvents';

/**
 * UI 渲染回调接口
 */
export interface AuthUICallbacks {
    onLoggingStart?: () => void;        // 登录开始（显示 Spinner）
    onLoginSuccess?: (data: { uid: number; sessionId: string }) => void; // 登录成功（Router Push）
    onLoginFailed?: (data: { errorCode: number; reason: string }) => void; // 登录失败（显示错误）
    onAppReady?: () => void;             // 应用就绪（移除 Loading）
}

/**
 * Auth 渲染器
 * 负责监听认证事件并更新 UI
 */
export class AuthRenderer {
    private static callbacks: AuthUICallbacks = {};
    private static isListening: boolean = false;

    /**
     * 初始化渲染器
     * @param callbacks UI 回调函数
     */
    static init(callbacks: AuthUICallbacks): void {
        AuthRenderer.callbacks = callbacks;

        // 订阅领域事件
        if (!AuthRenderer.isListening) {
            // 订阅登录请求事件（显示 Loading）
            AuthEvents.onLoginRequested(() => {
                AuthRenderer.handleLoggingStart();
            });

            // 订阅登录成功事件
            AuthEvents.onLoginSucceeded((data) => {
                AuthRenderer.handleLoginSuccess(data);
            });

            // 订阅登录失败事件
            AuthEvents.onLoginFailed((data) => {
                AuthRenderer.handleLoginFailed(data);
            });

            // 订阅应用就绪事件
            SysEvents.onAppReady(() => {
                AuthRenderer.handleAppReady();
            });

            AuthRenderer.isListening = true;
            console.log('[AuthRenderer] Subscribed to domain auth events');
        }
    }

    /**
     * 处理登录开始（S_Logging 状态）
     */
    private static handleLoggingStart(): void {
        console.log('[AuthRenderer] Rendering: Logging in...');

        if (AuthRenderer.callbacks.onLoggingStart) {
            AuthRenderer.callbacks.onLoggingStart();
        } else {
            // 默认行为：显示 Loading 提示
            AuthRenderer.showLoading('登录中...');
        }
    }

    /**
     * 处理登录成功（S_Ready 状态）
     */
    private static handleLoginSuccess(data: { uid: number; sessionId: string }): void {
        console.log('[AuthRenderer] Rendering: Login success');

        // 隐藏 Loading
        AuthRenderer.hideLoading();

        if (AuthRenderer.callbacks.onLoginSuccess) {
            AuthRenderer.callbacks.onLoginSuccess(data);
        } else {
            // 默认行为：显示成功提示并跳转
            AuthRenderer.showSuccess('登录成功！');
            setTimeout(() => {
                // Router.push('/home'); // 需要在实际应用中注入 Router
                console.log('[AuthRenderer] Would navigate to /home');
            }, 1000);
        }
    }

    /**
     * 处理登录失败（回退到 S_Init 状态）
     */
    private static handleLoginFailed(data: { errorCode: number; reason: string }): void {
        console.log('[AuthRenderer] Rendering: Login failed');

        // 隐藏 Loading
        AuthRenderer.hideLoading();

        if (AuthRenderer.callbacks.onLoginFailed) {
            AuthRenderer.callbacks.onLoginFailed(data);
        } else {
            // 默认行为：显示错误提示
            AuthRenderer.showError(`登录失败: ${data.reason}`);
        }
    }

    /**
     * 处理应用就绪
     */
    private static handleAppReady(): void {
        console.log('[AuthRenderer] Rendering: App ready');

        if (AuthRenderer.callbacks.onAppReady) {
            AuthRenderer.callbacks.onAppReady();
        } else {
            // 默认行为：移除 Splash Screen
            AuthRenderer.removeSplash();
        }
    }

    /**
     * 显示 Loading（默认实现）
     */
    private static showLoading(message: string): void {
        // 简单实现：可以替换为实际的 Loading 组件
        const loadingDiv = document.createElement('div');
        loadingDiv.id = 'auth-loading';
        loadingDiv.style.cssText = `
      position: fixed;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      background: rgba(0, 0, 0, 0.8);
      color: white;
      padding: 20px 40px;
      border-radius: 8px;
      font-size: 16px;
      z-index: 9999;
    `;
        loadingDiv.textContent = message;
        document.body.appendChild(loadingDiv);
    }

    /**
     * 隐藏 Loading
     */
    private static hideLoading(): void {
        const loadingDiv = document.getElementById('auth-loading');
        if (loadingDiv) {
            loadingDiv.remove();
        }
    }

    /**
     * 显示成功提示
     */
    private static showSuccess(message: string): void {
        const successDiv = document.createElement('div');
        successDiv.style.cssText = `
      position: fixed;
      top: 20px;
      right: 20px;
      background: #4ec9b0;
      color: white;
      padding: 15px 25px;
      border-radius: 8px;
      font-size: 14px;
      z-index: 9999;
      animation: slideIn 0.3s ease-out;
    `;
        successDiv.textContent = message;
        document.body.appendChild(successDiv);

        setTimeout(() => {
            successDiv.remove();
        }, 3000);
    }

    /**
     * 显示错误提示
     */
    private static showError(message: string): void {
        const errorDiv = document.createElement('div');
        errorDiv.style.cssText = `
      position: fixed;
      top: 20px;
      right: 20px;
      background: #f48771;
      color: white;
      padding: 15px 25px;
      border-radius: 8px;
      font-size: 14px;
      z-index: 9999;
      animation: slideIn 0.3s ease-out;
    `;
        errorDiv.textContent = message;
        document.body.appendChild(errorDiv);

        setTimeout(() => {
            errorDiv.remove();
        }, 3000);
    }

    /**
     * 移除 Splash Screen
     */
    private static removeSplash(): void {
        const splash = document.getElementById('splash-screen');
        if (splash) {
            splash.style.opacity = '0';
            setTimeout(() => {
                splash.remove();
            }, 500);
        }
    }
}
