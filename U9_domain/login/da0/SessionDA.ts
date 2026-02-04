import { SqliteAdapter } from '../../DC/core/SqliteAdapter';

export interface SessionData {
    uid: number;
    token: string;
    timestamp: number;
}

/**
 * Session Data Access (DA0)
 * Handles persistence of session data using SQLite
 */
export class SessionDA {
    private static get db() {
        return SqliteAdapter.getInstance();
    }

    /**
     * Save session to storage
     */
    static async saveSession(data: SessionData): Promise<void> {
        try {
            await this.db.init();
            
            // Generate a simple session ID (e.g., uid-timestamp)
            const sessionId = `sess_${data.uid}_${data.timestamp}`;
            // Expire in 7 days
            const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString();
            
            // Clean up old sessions for this user first (optional policy: single active session)
            await this.clearSession(data.uid);

            const sql = `
                INSERT INTO sessions (session_id, uid, token, created_at, expires_at)
                VALUES (?, ?, ?, CURRENT_TIMESTAMP, ?)
            `;
            
            this.db.run(sql, [sessionId, data.uid, data.token, expiresAt]);
            console.log('[SessionDA] Session saved to SQL');
        } catch (error) {
            console.error('[SessionDA] Failed to save session:', error);
            throw new Error('STORAGE_WRITE_FAILED');
        }
    }

    /**
     * Load session from storage
     * Returns the most recent valid session for the given user (if we had UID context)
     * OR generic load logic. 
     * Since the original signature didn't take UID, we might need to rely on stored 'current_user' logic or return null.
     * However, usually we need UID to query session.
     * Let's check how loadSession was used. It was used without arguments, implying a "Global Current Session".
     * In SQL world, we might need a separate "local_state" table or query by latest.
     * For now, let's query the most recently created valid session.
     */
    static async loadSession(): Promise<SessionData | null> {
        try {
            await this.db.init();
            // Query latest valid session
            const sql = `
                SELECT * FROM sessions 
                WHERE expires_at > CURRENT_TIMESTAMP 
                ORDER BY created_at DESC 
                LIMIT 1
            `;
            const results = this.db.query(sql);
            
            if (results && results.length > 0) {
                const row = results[0];
                return {
                    uid: row.uid,
                    token: row.token,
                    // Convert SQL timestamp string to ms number if needed, or just use current time for interface compat
                    timestamp: new Date(row.created_at).getTime() 
                };
            }
            return null;
        } catch (error) {
            console.warn('[SessionDA] Failed to load session:', error);
            return null;
        }
    }

    /**
     * Clear session from storage
     * If uid is provided, clear for that user. Otherwise clear all (or latest).
     */
    static async clearSession(uid?: number): Promise<void> {
        try {
            await this.db.init();
            if (uid) {
                const sql = `DELETE FROM sessions WHERE uid = ?`;
                this.db.run(sql, [uid]);
            } else {
                // If no UID provided, maybe we shouldn't clear ALL users?
                // But mimicking original behavior: "Clear 'the' session".
                // Safest might be to clear expired, or just latest?
                // Let's assume clear ALL is safe for a single-user client app, or we need to pass UID.
                // For now, let's log warning and do nothing if no UID, unless we want to "Logout All".
                // Original was `cacheManager.delete(KEY)`, which clears the single stored session.
                // So "Delete All" or "Delete Latest" is closest.
                // Let's go with "Delete All" since it's a client device.
                const sql = `DELETE FROM sessions`;
                this.db.run(sql);
            }
            console.log('[SessionDA] Session cleared from SQL');
        } catch (error) {
            console.error('[SessionDA] Failed to clear session:', error);
        }
    }
}
