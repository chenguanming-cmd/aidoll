import { SessionDA, SessionData } from './SessionDA';
import { AuthEvents } from '../events/AuthEvents';

/**
 * Auth Transaction Processor (DA0)
 * Coordinates atomic data operations during authentication
 */
export class AuthTransaction {
    /**
     * Commit a successful login transaction
     */
    static async commitLogin(uid: number, token: string): Promise<void> {
        const session: SessionData = {
            uid,
            token,
            timestamp: Date.now()
        };

        // 1. Persist session (SQL)
        await SessionDA.saveSession(session);

        // 2. Publish domain event
        AuthEvents.publishLoginSucceeded({
            uid,
            sessionId: `session-${uid}-${session.timestamp}`
        });
    }

    /**
     * Rollback/Handle failed login transaction
     */
    static async rollbackLogin(errorCode: number, reason: string): Promise<void> {
        console.warn(`[AuthTransaction] Login failed: ${reason} (code: ${errorCode})`);

        // 1. Clear any partial session data
        await SessionDA.clearSession();

        // 2. Publish domain event
        AuthEvents.publishLoginFailed({ errorCode, reason });
    }
}
