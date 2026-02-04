/**
 * Auth Domain Rules
 * Centralizes validation logic and business rules
 */
export class AuthRules {
    /**
     * Validate verification code format
     * Rule: Exactly 6 digits
     */
    static isValidVerificationCode(code: string): boolean {
        return /^\d{6}$/.test(code);
    }

    /**
     * Validate phone number format
     * Rule: E.164 format (approximate)
     */
    static isValidPhoneNumber(phone: string): boolean {
        return /^\+?[1-9]\d{1,14}$/.test(phone);
    }

    /**
     * Minimum token length for WASM
     */
    static readonly MIN_TOKEN_LENGTH = 6;
}
