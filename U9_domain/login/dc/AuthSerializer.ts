// Auth Serializer (JS Input DC)
// 将 JS 对象序列化为 WASM 内存，并调用 WASM 函数

import { AuthWasmAdapter } from './AuthWasmAdapter';
import { AuthEvents } from '../events/AuthEvents';
import { AuthTransaction } from '../da0/AuthTransaction';
import { AuthConstants } from '../l/AuthConstants';
import { AuthErrorCodes } from '../l/ErrorCodes';

export interface AuthData {
    uid: number;
    token: string;
}

/**
 * Auth 序列化器
 * 负责监听登录事件，序列化数据到 WASM，并根据结果发布相应事件
 */
export class AuthSerializer {
    private static adapter: AuthWasmAdapter = AuthWasmAdapter.getInstance();
    private static isListening: boolean = false;

    /**
     * 初始化序列化器
     * 自动订阅登录请求事件
     */
    static async init(): Promise<void> {
        // 确保 WASM 已初始化
        if (!AuthSerializer.adapter.isInitialized()) {
            await AuthSerializer.adapter.init();
        }

        // 订阅领域事件：登录请求
        if (!AuthSerializer.isListening) {
            AuthEvents.onLoginRequested((data) => {
                AuthSerializer.handleLoginRequest(data);
            });
            AuthSerializer.isListening = true;
            console.log('[AuthSerializer] Subscribed to domain LOGIN_REQUESTED events');
        }
    }

    /**
     * 处理登录请求
     */
    private static handleLoginRequest(data: { uid: number; token: string }): void {
        console.log(`[AuthSerializer] Handling login request for uid=${data.uid}`);

        try {
            // 序列化并发送到 WASM
            AuthSerializer.serialize({
                uid: data.uid,
                token: data.token,
            });
        } catch (error) {
            console.error('[AuthSerializer] Login request failed:', error);
            AuthTransaction.rollbackLogin(
                AuthErrorCodes.UNKNOWN,
                error instanceof Error ? error.message : 'Unknown error'
            );
        }
    }

    /**
     * 序列化登录数据并调用 WASM
     * @param data 认证数据
     */
    static serialize(data: AuthData): void {
        console.log('[AuthSerializer] Serializing auth data...');

        // 增加状态检查：如果已经是 S_READY 状态，说明已登录，不再重复调用 WASM
        const currentState = AuthSerializer.adapter.getAppState();
        if (currentState === AuthConstants.WASM_STATE.S_READY) {
            console.log('[AuthSerializer] Already in S_READY state, skipping redundant WASM login call');
            return;
        }

        // 调用 WASM 登录函数
        AuthSerializer.adapter.login(data.uid, data.token);

        // 读取 WASM 执行结果
        const state = AuthSerializer.adapter.getAppState();
        const error = AuthSerializer.adapter.getAppError();

        console.log(`[AuthSerializer] WASM result - state=${state}, error=${error}`);

        // 根据结果通过 Transaction 处理
        if (state === AuthConstants.WASM_STATE.S_READY && error === 0) {
            // 登录成功，提交事务
            AuthTransaction.commitLogin(data.uid, data.token).then(() => {
                console.log('[AuthSerializer] Login transaction committed');
            }).catch(err => {
                console.error('[AuthSerializer] Failed to commit login transaction:', err);
            });
        } else if (error !== 0) {
            // 登录失败，回滚事务
            const errorMessages: Record<number, string> = {
                [AuthErrorCodes.TOKEN_TOO_SHORT]: 'Token too short',
                [AuthErrorCodes.TOKEN_FORMAT_INVALID]: 'Token format invalid',
                [AuthErrorCodes.SESSION_WRITE_FAILED]: 'Session write failed',
                [AuthErrorCodes.UNKNOWN]: 'Unknown error',
            };

            AuthTransaction.rollbackLogin(
                error,
                errorMessages[error] || 'Unknown error'
            );
            console.log(`[AuthSerializer] Login transaction rolled back - code=${error}`);
        }
    }

    /**
     * 处理登出
     */
    static logout(): void {
        console.log('[AuthSerializer] Processing logout...');
        AuthSerializer.adapter.logout();

        // 清理持久化数据
        AuthTransaction.rollbackLogin(0, 'Logout');
    }

    /**
     * 重置状态机（测试用）
     */
    static reset(): void {
        AuthSerializer.adapter.resetFSM();
    }
}
