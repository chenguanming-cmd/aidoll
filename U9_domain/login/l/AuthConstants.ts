/**
 * Auth Domain Constants
 */
export const AuthConstants = {
    // Session keys
    STORAGE_KEY_SESSION: 'aidoll_auth_session',
    STORAGE_KEY_USER: 'aidoll_auth_user',

    // Timeouts
    LOGIN_TIMEOUT_MS: 10000,
    RETRY_LIMIT: 3,

    // WASM State Mapping (from AuthProtocol.ts)
    WASM_STATE: {
        NONE: 0,
        S_INIT: 1,
        S_LOGGING: 2,
        S_READY: 3
    }
};
