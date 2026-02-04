/**
 * 通用有限状态机引擎 (Generic FSM Engine)
 * 提供标准化的状态转换、钩子函数和历史追踪功能
 */

export type State = string | number;
export type Event = string | number;

export interface Transition<S extends State, E extends Event> {
    from: S | S[];
    event: E;
    to: S;
    onTransition?: (data?: any) => void;
}

export interface FSMConfig<S extends State, E extends Event> {
    name: string;
    initialState: S;
    transitions: Transition<S, E>[];
    onStateEnter?: (state: S, data?: any) => void;
    onStateExit?: (state: S, data?: any) => void;
    onInvalidTransition?: (from: S, event: E) => void;
}

export class FSMEngine<S extends State, E extends Event> {
    private currentState: S;
    private history: S[] = [];
    private config: FSMConfig<S, E>;

    constructor(config: FSMConfig<S, E>) {
        this.config = config;
        this.currentState = config.initialState;
        this.history.push(this.currentState);
    }

    /**
     * 获取当前状态
     */
    getState(): S {
        return this.currentState;
    }

    /**
     * 获取状态历史
     */
    getHistory(): ReadonlyArray<S> {
        return [...this.history];
    }

    /**
     * 触发状态转换
     * @param event 事件
     * @param data 携带的数据
     */
    transition(event: E, data?: any): boolean {
        const transition = this.config.transitions.find(t => {
            const fromMatch = Array.isArray(t.from)
                ? t.from.includes(this.currentState)
                : t.from === this.currentState;
            return fromMatch && t.event === event;
        });

        if (!transition) {
            if (this.config.onInvalidTransition) {
                this.config.onInvalidTransition(this.currentState, event);
            } else {
                console.warn(`[FSM:${this.config.name}] Invalid transition from ${this.currentState} with event ${event}`);
            }
            return false;
        }

        const oldState = this.currentState;
        const newState = transition.to;

        // 执行退出钩子
        if (this.config.onStateExit) {
            this.config.onStateExit(oldState, data);
        }

        // 更新状态
        this.currentState = newState;
        this.history.push(newState);

        // 执行转换钩子
        if (transition.onTransition) {
            transition.onTransition(data);
        }

        // 执行进入钩子
        if (this.config.onStateEnter) {
            this.config.onStateEnter(newState, data);
        }

        console.log(`[FSM:${this.config.name}] Transition: ${oldState} --(${event})--> ${newState}`);
        return true;
    }

    /**
     * 重置状态机
     */
    reset(): void {
        this.currentState = this.config.initialState;
        this.history = [this.currentState];
        console.log(`[FSM:${this.config.name}] Reset to ${this.currentState}`);
    }

    /**
     * 验证历史记录中是否包含特定状态
     */
    hasVisited(state: S): boolean {
        return this.history.includes(state);
    }
}
