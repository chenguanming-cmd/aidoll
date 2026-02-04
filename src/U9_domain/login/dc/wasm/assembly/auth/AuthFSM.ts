// WASM 认证状态机
// 实现应用级状态转换：None -> S_Init -> S_Logging -> S_Ready

import { AppState, AuthErrorCode } from './AuthProtocol';

// 全局状态
let currentState: AppState = AppState.None;
let errorCode: AuthErrorCode = AuthErrorCode.None;

// Session 数据（简化版，实际应该持久化到 IndexedDB）
let sessionUid: u64 = 0;
let sessionToken: string = '';

/**
 * 初始化应用（Bootstrap）
 * @param dpi 屏幕像素比
 * 状态转换：None -> S_Init
 */
export function initApp(dpi: f32): void {
    if (currentState === AppState.None) {
        currentState = AppState.S_Init;
        errorCode = AuthErrorCode.None;
        console.log(`[WASM AuthFSM] None -> S_Init (DPI: ${dpi})`);

        // TODO: 内存池分配逻辑
        // allocate_memory_pool(dpi);
    } else {
        console.log('[WASM AuthFSM] initApp ignored, already initialized');
    }
}

/**
 * 登录处理
 * @param uid 用户 ID
 * @param tokenPtr 指向 Token 字符串的指针
 * 
 * 状态转换：
 * - S_Init -> S_Logging -> S_Ready（成功）
 * - S_Init -> S_Logging -> S_Init（失败）
 */
export function dc_auth_login(uid: u64, tokenPtr: usize): void {
    console.log(`[WASM AuthFSM] dc_auth_login called with uid=${uid}`);

    // 验证当前状态
    if (currentState !== AppState.S_Init) {
        console.log(`[WASM AuthFSM] Login rejected: not in S_Init state (current: ${currentState})`);
        errorCode = AuthErrorCode.Unknown;
        return;
    }

    // FSM: S_Init -> S_Logging
    currentState = AppState.S_Logging;
    errorCode = AuthErrorCode.None;
    console.log('[WASM AuthFSM] S_Init -> S_Logging');

    // 读取 Token 字符串
    // 注意：这里假设 tokenPtr 指向的是 UTF-16 编码的字符串
    const token = String.UTF16.decode(changetype<ArrayBuffer>(tokenPtr));
    console.log(`[WASM AuthFSM] Token length: ${token.length}`);

    // 验证 Token 格式（严格校验：长度必须等于 6）
    if (token.length !== 6) {
        console.log('[WASM AuthFSM] Token validation failed: must be exactly 6 characters');
        errorCode = AuthErrorCode.TokenTooShort;
        currentState = AppState.S_Init; // 回退到 S_Init
        console.log('[WASM AuthFSM] S_Logging -> S_Init (LoginFail)');
        return;
    }

    // TODO: 更复杂的 Token 校验逻辑（如格式、签名验证等）

    // 写入 Session 上下文（简化版）
    sessionUid = uid;
    sessionToken = token;
    console.log(`[WASM AuthFSM] Session stored: uid=${sessionUid}`);

    // FSM: S_Logging -> S_Ready
    currentState = AppState.S_Ready;
    errorCode = AuthErrorCode.None;
    console.log('[WASM AuthFSM] S_Logging -> S_Ready (LoginSuccess)');
}

/**
 * 登出处理
 * 状态转换：S_Ready -> S_Init
 */
export function dc_auth_logout(): void {
    if (currentState === AppState.S_Ready) {
        sessionUid = 0;
        sessionToken = '';
        currentState = AppState.S_Init;
        errorCode = AuthErrorCode.None;
        console.log('[WASM AuthFSM] S_Ready -> S_Init (Logout)');
    } else {
        console.log('[WASM AuthFSM] Logout ignored: not in S_Ready state');
    }
}

/**
 * 获取当前应用状态
 */
export function get_app_state(): u8 {
    return <u8>currentState;
}

/**
 * 获取当前错误码
 */
export function get_app_error(): u8 {
    return <u8>errorCode;
}

/**
 * 获取当前 Session UID（调试用）
 */
export function get_session_uid(): u64 {
    return sessionUid;
}

/**
 * 重置状态机（测试用）
 */
export function reset_fsm(): void {
    currentState = AppState.None;
    errorCode = AuthErrorCode.None;
    sessionUid = 0;
    sessionToken = '';
    console.log('[WASM AuthFSM] State machine reset');
}
