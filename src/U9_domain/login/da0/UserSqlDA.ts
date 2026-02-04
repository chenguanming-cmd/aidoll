import { SqliteAdapter } from '../../DC/core/SqliteAdapter';

export interface UserSqlData {
    uid?: number;
    phoneNumber: string;
    nickname?: string;
    avatarUrl?: string;
    passwordHash?: string;
    createdAt?: number;
    lastLoginAt?: number;
}

/**
 * User SQL Data Access
 * Provides SQL-based persistence for User domain
 */
export class UserSqlDA {
    private get db() {
        return SqliteAdapter.getInstance();
    }

    /**
     * Initialize/Ensure DB is ready (Optional wrapper)
     */
    async init(): Promise<void> {
        await this.db.init();
    }

    /**
     * Create a new user
     */
    async createUser(user: UserSqlData): Promise<number> {
        await this.db.init();
        const sql = `
            INSERT INTO users (phone_number, nickname, avatar_url, password_hash, created_at, last_login_at)
            VALUES (?, ?, ?, ?, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP)
        `;
        const params = [user.phoneNumber, user.nickname || null, user.avatarUrl || null, user.passwordHash || null];
        
        // Note: SqliteAdapter.run currently doesn't return lastInsertId directly in its wrapper.
        // We might need to query it back or update SqliteAdapter if needed.
        // For now, assuming successful insert, we query by phone.
        this.db.run(sql, params);
        
        const created = await this.getUserByPhone(user.phoneNumber);
        if (!created) throw new Error('User creation failed');
        return created.uid!;
    }

    /**
     * Find user by Phone Number
     */
    async getUserByPhone(phoneNumber: string): Promise<UserSqlData | null> {
        await this.db.init();
        const sql = `SELECT * FROM users WHERE phone_number = ?`;
        const results = this.db.query(sql, [phoneNumber]);
        
        if (results && results.length > 0) {
            const row = results[0];
            return {
                uid: row.uid,
                phoneNumber: row.phone_number,
                nickname: row.nickname,
                avatarUrl: row.avatar_url,
                passwordHash: row.password_hash,
                // Convert SQLite timestamp if needed, or keep as string
                createdAt: row.created_at,
                lastLoginAt: row.last_login_at
            };
        }
        return null;
    }

    /**
     * Update user login time
     */
    async updateLoginTime(uid: number): Promise<void> {
        await this.db.init();
        const sql = `UPDATE users SET last_login_at = CURRENT_TIMESTAMP WHERE uid = ?`;
        this.db.run(sql, [uid]);
    }

    /**
     * Check if user exists
     */
    async exists(phoneNumber: string): Promise<boolean> {
        const user = await this.getUserByPhone(phoneNumber);
        return !!user;
    }
}
