import { AuthCommands, LoginCommand } from '../../cmd/AuthCommands';
import { AuthRules } from '../../l/AuthRules';
import { AuthTransaction } from '../../da0/AuthTransaction';
import { AuthErrorCodes, AuthErrorMessages } from '../../l/ErrorCodes';
import { UserSqlDA } from '../../da0/UserSqlDA';

/**
 * Auth Domain Service
 * Orchestrates complex domain operations
 */
export class AuthService {
    private static userSqlDA = new UserSqlDA();

    /**
     * Perform login with validation
     */
    static async login(phoneNumber: string, verificationCode: string): Promise<void> {
        console.log(`[AuthService] Attempting login for ${phoneNumber}`);

        // 1. Domain Validation
        if (!AuthRules.isValidPhoneNumber(phoneNumber)) {
            AuthTransaction.rollbackLogin(AuthErrorCodes.TOKEN_FORMAT_INVALID, 'Invalid phone number format');
            return;
        }

        if (!AuthRules.isValidVerificationCode(verificationCode)) {
            AuthTransaction.rollbackLogin(AuthErrorCodes.TOKEN_FORMAT_INVALID, AuthErrorMessages[AuthErrorCodes.TOKEN_FORMAT_INVALID]);
            return;
        }

        try {
            // 2. User Lookup / Creation (SQL)
            await this.userSqlDA.init();
            let user = await this.userSqlDA.getUserByPhone(phoneNumber);
            
            let uid: number;
            
            if (!user) {
                console.log(`[AuthService] New user detected: ${phoneNumber}. Registering...`);
                // Auto-register
                uid = await this.userSqlDA.createUser({
                    phoneNumber: phoneNumber,
                    nickname: `User_${phoneNumber.slice(-4)}`,
                    avatarUrl: 'default_avatar.png'
                });
            } else {
                console.log(`[AuthService] User found: ${user.nickname} (UID: ${user.uid})`);
                uid = user.uid!;
                // Update login time
                await this.userSqlDA.updateLoginTime(uid);
            }

            // 3. Execute Command
            const cmd: LoginCommand = {
                uid: uid,
                token: verificationCode
            };

            AuthCommands.login(cmd);

        } catch (error) {
            console.error('[AuthService] SQL Operation Failed:', error);
            AuthTransaction.rollbackLogin(AuthErrorCodes.SYSTEM_ERROR, 'Database error');
        }
    }

    /**
     * Perform logout
     */
    static logout(): void {
        AuthCommands.logout();
    }
}
