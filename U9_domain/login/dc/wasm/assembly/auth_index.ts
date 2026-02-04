// WASM Auth Module Entry Point
// 导出所有认证相关的 WASM 函数

export {
    initApp,
    dc_auth_login,
    dc_auth_logout,
    get_app_state,
    get_app_error,
    get_session_uid,
    reset_fsm
} from './auth/AuthFSM';

export {
    AppState,
    AuthErrorCode,
    AppStateData
} from './auth/AuthProtocol';

export {
    TokenValidator,
    SessionManager
} from './auth/AuthLogic';
