// Story FSM State Definitions
export enum StoryState {
    S_INIT = 0,       // 初始化状态
    S_PLAYING = 1,    // 播放中
    S_BRANCHING = 2,  // 分支选择中
    S_WAITING = 3,    // 等待输入
    S_WAIT_PAY = 4    // 等待支付确认
}

// Global FSM state
let currentState: StoryState = StoryState.S_INIT;

/**
 * 获取当前 FSM 状态
 */
export function getFSMState(): StoryState {
    return currentState;
}

/**
 * 设置 FSM 状态
 */
export function setFSMState(newState: StoryState): void {
    const oldState = currentState;
    currentState = newState;

    // 记录状态转换日志 (可选)
    // console.log(`[WASM FSM] State transition: ${oldState} -> ${newState}`);
}

/**
 * FSM 状态转换：初始化 -> 播放
 */
export function transitionToPlaying(): void {
    if (currentState === StoryState.S_INIT || currentState === StoryState.S_WAITING) {
        setFSMState(StoryState.S_PLAYING);
    }
}

/**
 * FSM 状态转换：播放 -> 分支
 */
export function transitionToBranching(): void {
    if (currentState === StoryState.S_PLAYING) {
        setFSMState(StoryState.S_BRANCHING);
    }
}

/**
 * FSM 状态转换：分支 -> 播放 (选择成功)
 */
export function transitionBranchToPlaying(): void {
    if (currentState === StoryState.S_BRANCHING) {
        setFSMState(StoryState.S_PLAYING);
    }
}

/**
 * FSM 状态转换：播放 -> 等待支付
 */
export function transitionToWaitPay(): void {
    if (currentState === StoryState.S_PLAYING || currentState === StoryState.S_BRANCHING) {
        setFSMState(StoryState.S_WAIT_PAY);
    }
}

/**
 * FSM 状态转换：等待支付 -> 播放 (支付成功)
 */
export function transitionWaitPayToPlaying(): void {
    if (currentState === StoryState.S_WAIT_PAY) {
        setFSMState(StoryState.S_PLAYING);
    }
}

/**
 * FSM 状态转换：播放 -> 等待
 */
export function transitionToWaiting(): void {
    if (currentState === StoryState.S_PLAYING) {
        setFSMState(StoryState.S_WAITING);
    }
}

/**
 * 重置 FSM 到初始状态
 */
export function resetFSM(): void {
    setFSMState(StoryState.S_INIT);
}
