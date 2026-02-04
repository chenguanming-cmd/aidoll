import { AuthRules } from '../../l/AuthRules';

/**
 * Token Value Object
 */
export class Token {
    constructor(private readonly value: string) {
        if (!AuthRules.isValidVerificationCode(value)) {
            throw new Error('INVALID_TOKEN_FORMAT');
        }
    }

    get val(): string {
        return this.value;
    }
}
