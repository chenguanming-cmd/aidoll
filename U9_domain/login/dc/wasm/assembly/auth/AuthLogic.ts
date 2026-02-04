// WASM 认证业务逻辑
// Token 校验、Session 管理等业务逻辑

import { AuthErrorCode } from './AuthProtocol';

/**
 * Token 校验规则
 */
export class TokenValidator {
    /**
     * 校验 Token 格式
     * @param token Token 字符串
     * @returns 错误码（None = 校验通过）
     */
    static validate(token: string): AuthErrorCode {
        // 规则 1: 长度校验
        if (token.length < 10) {
            return AuthErrorCode.TokenTooShort;
        }

        // 规则 2: 不能为空或全空格
        if (token.trim().length === 0) {
            return AuthErrorCode.TokenInvalid;
        }

        // 规则 3: 不能包含特殊字符（示例）
        // const specialChars = ['<', '>', '&', '"', "'"];
        // for (let i = 0; i < specialChars.length; i++) {
        //   if (token.includes(specialChars[i])) {
        //     return AuthErrorCode.TokenInvalid;
        //   }
        // }

        // TODO: 更复杂的校验逻辑（如 JWT 签名验证）

        return AuthErrorCode.None;
    }
}

/**
 * Session 管理器（简化版）
 */
export class SessionManager {
    private static uid: u64 = 0;
    private static token: string = '';
    private static timestamp: i64 = 0;

    /**
     * 存储 Session
     */
    static store(uid: u64, token: string): void {
        SessionManager.uid = uid;
        SessionManager.token = token;
        SessionManager.timestamp = Date.now();
        console.log(`[SessionManager] Stored session for uid=${uid}`);
    }

    /**
     * 清除 Session
     */
    static clear(): void {
        SessionManager.uid = 0;
        SessionManager.token = '';
        SessionManager.timestamp = 0;
        console.log('[SessionManager] Session cleared');
    }

    /**
     * 获取当前 UID
     */
    static getUid(): u64 {
        return SessionManager.uid;
    }

    /**
     * 检查 Session 是否有效
     */
    static isValid(): bool {
        // 简单校验：UID 不为 0 且 Token 不为空
        return SessionManager.uid !== 0 && SessionManager.token.length > 0;
    }

    /**
     * 检查 Session 是否过期（示例：24 小时）
     */
    static isExpired(): bool {
        const now = Date.now();
        const elapsed = now - SessionManager.timestamp;
        const twentyFourHours = 24 * 60 * 60 * 1000; // 毫秒
        return elapsed > twentyFourHours;
    }
}
