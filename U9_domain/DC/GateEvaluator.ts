import { SqliteAdapter } from './core/SqliteAdapter';

export interface IGateResult {
    unlock_list: string[];
    lock_hints: Map<string, string>;
}

export class GateEvaluator {
    /**
     * 评估所有门控规则
     * @param triggerSource 触发源 (e.g., "STATE_CHANGE", "USER_CLICK")
     */
    static async evaluate(triggerSource: string): Promise<IGateResult> {
        const sqlite = SqliteAdapter.getInstance();
        await sqlite.init();

        const unlock_list: string[] = [];
        const lock_hints = new Map<string, string>();

        // 1. 评估 Gate_S16
        // 规则: ALL(JOIN_R02, KILL_R09, SECRET_ANY_R09)
        // 注意: HAREM_ANY_R02 在此简化为 JOIN_R02 (假设) 或忽略，以匹配现有 SQL 能力
        const isJoinR02 = this.checkJoin(sqlite, 'R02');
        const isKillR09 = this.checkKill(sqlite, 'R09');
        const isSecretOpen = sqlite.isSecretAnyR09();

        if (isJoinR02 && isKillR09 && isSecretOpen) {
            unlock_list.push('S16');
        } else {
            const missing: string[] = [];
            if (!isJoinR02) missing.push('需加入R02');
            if (!isKillR09) missing.push('需讨伐R09');
            if (!isSecretOpen) missing.push('需解锁秘密门');

            if (missing.length > 0) {
                lock_hints.set('S16', missing.join(' + '));
            }
        }

        // 2. 评估 Gate_S09 (TC01: JOIN_R02 + JOIN_R03)
        const isJoinR03 = this.checkJoin(sqlite, 'R03');
        if (isJoinR02 && isJoinR03) {
            unlock_list.push('S09');
        } else {
            const missingS09: string[] = [];
            if (!isJoinR02) missingS09.push('需加入R02');
            if (!isJoinR03) missingS09.push('需加入R03');
            if (missingS09.length > 0) {
                lock_hints.set('S09', missingS09.join(' + '));
            }
        }

        // 3. 评估 Gate_S31 (TC02: KILL_R06 + KILL_R09)
        const isKillR06 = this.checkKill(sqlite, 'R06');
        if (isKillR06 && isKillR09) {
            unlock_list.push('S31');
        } else {
            const missingS31: string[] = [];
            if (!isKillR06) missingS31.push('需讨伐R06');
            if (!isKillR09) missingS31.push('需讨伐R09');
            if (missingS31.length > 0) {
                lock_hints.set('S31', missingS31.join(' + '));
            }
        }

        return { unlock_list, lock_hints };
    }

    private static checkJoin(sqlite: SqliteAdapter, girlId: string): boolean {
        const rows = sqlite.query('SELECT is_join FROM join_flags WHERE girl_id = ?', [girlId]);
        return rows && rows.length > 0 && Number(rows[0].is_join) === 1;
    }

    private static checkKill(sqlite: SqliteAdapter, bossId: string): boolean {
        const rows = sqlite.query('SELECT is_kill FROM kill_flags WHERE boss_id = ?', [bossId]);
        return rows && rows.length > 0 && Number(rows[0].is_kill) === 1;
    }
}
