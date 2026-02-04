import { FSMEngine, FSMConfig } from '../../../U13_FE_FSM/FSMEngine';

/**
 * 应用状态枚举
 */
export enum AppState {
    None = 0,      // 未初始化
    S_Init = 1,    // 初始化中
    S_Logging = 2, // 登录中
    S_Ready = 3,   // 就绪
}

/**
 * 状态转换事件
 */
export enum StateEvent {
    Bootstrap = 'Bootstrap',        // 应用启动
    LoginRequest = 'LoginRequest',  // 登录请求
    LoginSuccess = 'LoginSuccess',  // 登录成功
    LoginFail = 'LoginFail',        // 登录失败
}

/**
 * 应用生命周期状态机配置
 */
const fsmConfig: FSMConfig<AppState, StateEvent> = {
    name: 'AppLifecycle',
    initialState: AppState.None,
    transitions: [
        { from: AppState.None, event: StateEvent.Bootstrap, to: AppState.S_Init },
        { from: AppState.S_Init, event: StateEvent.LoginRequest, to: AppState.S_Logging },
        { from: AppState.S_Logging, event: StateEvent.LoginSuccess, to: AppState.S_Ready },
        { from: AppState.S_Logging, event: StateEvent.LoginFail, to: AppState.S_Init },
    ],
    onInvalidTransition: (from, event) => {
        if (from === AppState.S_Ready) {
            console.warn('[AppLifecycleFSM] Already in S_Ready, transition ignored');
        } else {
            console.error(`[AppLifecycleFSM] Invalid transition from ${AppState[from]} with event ${event}`);
        }
    }
};

/**
 * 应用生命周期状态机（封装 FSMEngine）
 */
export class AppLifecycleFSM {
    private engine: FSMEngine<AppState, StateEvent>;

    constructor() {
        this.engine = new FSMEngine(fsmConfig);
    }

    getState(): AppState {
        return this.engine.getState();
    }

    getHistory(): ReadonlyArray<AppState> {
        return this.engine.getHistory();
    }

    transition(event: StateEvent): void {
        this.engine.transition(event);
    }

    validate(): boolean {
        // 验收标准: 严禁跳过 S_Logging
        const history = this.engine.getHistory();
        const hasLogging = history.includes(AppState.S_Logging);
        const hasReady = this.getState() === AppState.S_Ready || history.includes(AppState.S_Ready);

        if (hasReady && !hasLogging) {
            console.error('[AppLifecycleFSM] VIOLATION: Skipped S_Logging state!');
            return false;
        }
        return true;
    }

    reset(): void {
        this.engine.reset();
    }

    debug(): void {
        console.log('[AppLifecycleFSM] Debug Info:');
        console.log(`  Current State: ${AppState[this.getState()]} (${this.getState()})`);
        console.log(`  History: ${this.engine.getHistory().map(s => AppState[s]).join(' -> ')}`);
        console.log(`  Is Valid: ${this.validate()}`);
    }
}

// 导出单例
export const appLifecycleFSM = new AppLifecycleFSM();
