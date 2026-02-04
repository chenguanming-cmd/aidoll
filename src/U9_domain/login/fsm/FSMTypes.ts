// 状态机类型定义
// 通用状态机接口和类型

/**
 * 状态机接口
 */
export interface IStateMachine<S, E> {
    /** 获取当前状态 */
    getState(): S;

    /** 状态转换 */
    transition(event: E): void;

    /** 验证状态流转是否合法 */
    validate(): boolean;

    /** 重置状态机 */
    reset(): void;
}

/**
 * 状态转换规则
 */
export interface StateTransition<S, E> {
    fromState: S;
    event: E;
    toState: S;
    guard?: () => boolean; // 转换条件
    action?: () => void;   // 转换动作
}

/**
 * 状态机配置
 */
export interface StateMachineConfig<S, E> {
    initialState: S;
    transitions: StateTransition<S, E>[];
    onInvalidTransition?: (state: S, event: E) => void;
}
