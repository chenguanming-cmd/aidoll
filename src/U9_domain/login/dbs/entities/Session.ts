import { UserId } from '../value-objects/UserId';
import { Token } from '../value-objects/Token';

/**
 * Session Entity
 */
export class Session {
    constructor(
        public readonly sessionId: string,
        public readonly userId: UserId,
        public readonly token: Token,
        public readonly createdAt: number
    ) { }

    get isExpired(): boolean {
        // Example: 24h expiry
        return Date.now() - this.createdAt > 24 * 60 * 60 * 1000;
    }
}
