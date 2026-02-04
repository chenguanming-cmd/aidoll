import { AuthEvents, LoginRequestedEvent } from '../events/AuthEvents';
import { AuthSerializer } from '../dc/AuthSerializer';

export interface LoginCommand {
    uid: number;
    token: string;
}

/**
 * Auth Domain Commands
 * Coordinates domain actions and triggers serialization
 */
export class AuthCommands {
    /**
     * Execute login command
     */
    static login(cmd: LoginCommand): void {
        console.log(`[AuthCommands] Executing login for uid=${cmd.uid}`);

        // 1. Publish domain event (Internal)
        AuthEvents.publishLoginRequested(cmd);

        // 2. Trigger serialization to WASM
        AuthSerializer.serialize({
            uid: cmd.uid,
            token: cmd.token
        });
    }

    /**
     * Execute logout command
     */
    static logout(): void {
        console.log('[AuthCommands] Executing logout');
        AuthSerializer.logout();
    }
}
