/**
 * Auth Domain Error Codes
 */
export enum AuthErrorCodes {
    NONE = 0,
    TOKEN_TOO_SHORT = 1,
    TOKEN_FORMAT_INVALID = 2,
    SESSION_WRITE_FAILED = 3,
    NETWORK_ERROR = 4,
    UNKNOWN = 99
}

export const AuthErrorMessages: Record<number, string> = {
    [AuthErrorCodes.NONE]: 'Success',
    [AuthErrorCodes.TOKEN_TOO_SHORT]: 'Verification code must be 6 digits',
    [AuthErrorCodes.TOKEN_FORMAT_INVALID]: 'Invalid verification code format',
    [AuthErrorCodes.SESSION_WRITE_FAILED]: 'Failed to save session',
    [AuthErrorCodes.NETWORK_ERROR]: 'Network connection error',
    [AuthErrorCodes.UNKNOWN]: 'An unknown error occurred'
};
