// FSM Validator
// 验证状态机流转是否合法

import { AppState } from '../fsm/AppLifecycleFSM';

export interface StateTransitionRecord {
    fromState: AppState;
    toState: AppState;
    event: string;
    timestamp: number;
}

/**
 * FSM 验证器
 * 记录并验证状态流转历史
 */
export class FSMValidator {
    private history: StateTransitionRecord[] = [];
    private violations: string[] = [];

    /**
     * 记录状态转换
     */
    recordTransition(fromState: AppState, toState: AppState, event: string): void {
        this.history.push({
            fromState,
            toState,
            event,
            timestamp: Date.now(),
        });

        console.log(
            `[FSMValidator] Recorded: ${AppState[fromState]} -> ${AppState[toState]} (${event})`
        );
    }

    /**
     * 验证状态流转是否合法
     * @returns 是否合法
     */
    validate(): boolean {
        this.violations = [];

        // 验收标准: 严禁跳过 S_Logging
        const hasLogging = this.history.some(
            record => record.toState === AppState.S_Logging || record.fromState === AppState.S_Logging
        );
        const hasReady = this.history.some(
            record => record.toState === AppState.S_Ready
        );

        if (hasReady && !hasLogging) {
            const violation = 'CRITICAL VIOLATION: Reached S_Ready without going through S_Logging!';
            this.violations.push(violation);
            console.error(`[FSMValidator] ❌ ${violation}`);
            return false;
        }

        // 验证状态转换顺序
        for (let i = 0; i < this.history.length; i++) {
            const record = this.history[i];

            // 检查是否有非法转换
            if (!this.isValidTransition(record.fromState, record.toState, record.event)) {
                const violation = `Invalid transition: ${AppState[record.fromState]} -> ${AppState[record.toState]} (${record.event})`;
                this.violations.push(violation);
                console.warn(`[FSMValidator] ⚠️ ${violation}`);
            }
        }

        if (this.violations.length === 0) {
            console.log('[FSMValidator] ✅ All state transitions are valid');
            return true;
        } else {
            console.error(`[FSMValidator] ❌ Found ${this.violations.length} violation(s)`);
            return false;
        }
    }

    /**
     * 检查单个状态转换是否有效
     */
    private isValidTransition(from: AppState, to: AppState, event: string): boolean {
        // 定义合法的状态转换规则
        const validTransitions: Record<AppState, AppState[]> = {
            [AppState.None]: [AppState.S_Init],
            [AppState.S_Init]: [AppState.S_Logging, AppState.None], // 允许 Reset 回 None
            [AppState.S_Logging]: [AppState.S_Ready, AppState.S_Init], // 成功 or 失败回退
            [AppState.S_Ready]: [AppState.S_Init], // 登出回到 S_Init
        };

        const allowedNextStates = validTransitions[from] || [];
        return allowedNextStates.includes(to);
    }

    /**
     * 获取状态历史
     */
    getHistory(): ReadonlyArray<StateTransitionRecord> {
        return [...this.history];
    }

    /**
     * 获取违规记录
     */
    getViolations(): ReadonlyArray<string> {
        return [...this.violations];
    }

    /**
     * 生成验证报告
     */
    generateReport(): string {
        let report = '\n╔══════════════════════════════════════════════════════════╗\n';
        report += '║           FSM Validation Report                          ║\n';
        report += '╚══════════════════════════════════════════════════════════╝\n\n';

        // 状态历史
        report += '📜 State Transition History:\n';
        report += '─────────────────────────────────────────────────────────\n';
        this.history.forEach((record, index) => {
            const time = new Date(record.timestamp).toISOString().split('T')[1].slice(0, 12);
            report += `${index + 1}. [${time}] ${AppState[record.fromState]} -> ${AppState[record.toState]} (${record.event})\n`;
        });

        // 验证结果
        report += '\n🔍 Validation Results:\n';
        report += '─────────────────────────────────────────────────────────\n';

        if (this.violations.length === 0) {
            report += '✅ All state transitions are valid\n';
            report += '✅ No violations detected\n';
        } else {
            report += `❌ Found ${this.violations.length} violation(s):\n`;
            this.violations.forEach((violation, index) => {
                report += `   ${index + 1}. ${violation}\n`;
            });
        }

        report += '─────────────────────────────────────────────────────────\n';

        return report;
    }

    /**
     * 清空历史和违规记录
     */
    clear(): void {
        this.history = [];
        this.violations = [];
        console.log('[FSMValidator] History and violations cleared');
    }
}

// 导出单例
export const fsmValidator = new FSMValidator();
