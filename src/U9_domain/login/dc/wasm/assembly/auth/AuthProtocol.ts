// WASM 协议定义：AuthData 和 AppState
// 定义 JS ↔ WASM 通信的数据结构

/**
 * 应用状态枚举（与 JS 端的 AppState 对应）
 */
export enum AppState {
    None = 0,      // 未初始化
    S_Init = 1,    // 初始化中
    S_Logging = 2, // 登录中
    S_Ready = 3,   // 就绪
}

/**
 * 错误码定义
 */
export enum AuthErrorCode {
    None = 0,              // 无错误
    TokenTooShort = 1,     // Token 长度不足
    TokenInvalid = 2,      // Token 格式无效
    SessionWriteFail = 3,  // Session 写入失败
    Unknown = 99,          // 未知错误
}

/**
 * AuthData 结构（输入协议）
 * 注意：WASM 不直接使用 struct，而是通过函数参数传递
 */
// export class AuthData {
//   uid: u64;
//   tokenPtr: usize; // 指向 UTF-16 字符串的指针
// }

/**
 * AppStateData 结构（输出协议）
 */
export class AppStateData {
    state: u8;    // AppState 枚举值
    errorCode: u8; // AuthErrorCode 枚举值

    constructor(state: u8, errorCode: u8) {
        this.state = state;
        this.errorCode = errorCode;
    }
}
/**
 * SysStatusData 结构（系统状态输出协议）
 */
export class SysStatusData {
    ready: bool;

    constructor(ready: bool) {
        this.ready = ready;
    }
}
