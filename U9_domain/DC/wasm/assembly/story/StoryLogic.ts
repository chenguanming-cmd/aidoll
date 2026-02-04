import { getFSMState, setFSMState, StoryState, transitionBranchToPlaying, transitionWaitPayToPlaying } from './StoryFSM';

/**
 * Choice Result Structure (对应 Output Protocol)
 * Struct Result { success: bool, bonus: [i32] }
 */
export class ChoiceResult {
    success: bool;
    bonus: Array<i32>;

    constructor(success: bool, bonus: Array<i32>) {
        this.success = success;
        this.bonus = bonus;
    }
}

/**
 * Pay Result Structure
 * Struct PayRes { ok: bool, bal: i32 }
 */
export class PayResult {
    ok: bool;
    bal: i32;

    constructor(ok: bool, bal: i32) {
        this.ok = ok;
        this.bal = bal;
    }
}

// 全局玩家属性 (简化实现，实际应从更复杂的状态管理获取)
let playerAttribute: i32 = 10;
let playerGold: i32 = 100; // 初始金币

/**
 * 设置玩家属性值
 */
export function setPlayerAttribute(value: i32): void {
    playerAttribute = value;
}

/**
 * 获取玩家属性值
 */
export function getPlayerAttribute(): i32 {
    return playerAttribute;
}

/**
 * 设置玩家金币
 */
export function setPlayerGold(value: i32): void {
    playerGold = value;
}

/**
 * 获取玩家金币
 */
export function getPlayerGold(): i32 {
    return playerGold;
}

/**
 * 计算选择奖励 (根据选项索引)
 */
function calculateBonus(choiceIdx: u8): Array<i32> {
    const bonus = new Array<i32>(2);

    // 根据选项返回不同的奖励 [金币, 经验]
    switch (choiceIdx) {
        case 0:
            bonus[0] = 100; // 金币
            bonus[1] = 50;  // 经验
            break;
        case 1:
            bonus[0] = 80;
            bonus[1] = 60;
            break;
        case 2:
            bonus[0] = 120;
            bonus[1] = 40;
            break;
        case 3:
            bonus[0] = 90;
            bonus[1] = 70;
            break;
        default:
            bonus[0] = 0;
            bonus[1] = 0;
    }

    return bonus;
}

/**
 * 处理用户选择 (核心逻辑)
 * @param choiceIdx 选项索引 (0-3)
 * @param requiredAttr 所需属性值
 * @returns 选择结果
 */
export function handleChoice(choiceIdx: u8, requiredAttr: i32): ChoiceResult {
    const currentState = getFSMState();

    // 1. FSM 状态检查：必须在 S_BRANCHING 状态才能选择
    if (currentState !== StoryState.S_BRANCHING) {
        // 无法在非分支状态选择
        return new ChoiceResult(false, new Array<i32>(0));
    }

    // 2. 属性校验: Attr >= Req
    const currentAttr = getPlayerAttribute();
    if (currentAttr >= requiredAttr) {
        // ✅ 属性满足
        // 3. FSM 状态转换: S_BRANCHING -> S_PLAYING
        transitionBranchToPlaying();

        // 4. 计算并返回奖励
        const bonus = calculateBonus(choiceIdx);
        return new ChoiceResult(true, bonus);

    } else {
        // ❌ 属性不足
        // FSM 保持在 S_BRANCHING 状态 (不做任何状态转换)
        return new ChoiceResult(false, new Array<i32>(0));
    }
}

/**
 * 处理费用确认 (核心逻辑)
 * @param cost 消耗金额
 * @returns 支付结果
 */
export function handleConfirmCost(cost: i32): PayResult {
    const currentState = getFSMState();

    // 1. FSM 状态检查：必须在 S_WAIT_PAY 状态才能支付
    if (currentState !== StoryState.S_WAIT_PAY) {
        return new PayResult(false, playerGold);
    }

    // 2. 余额校验
    if (playerGold >= cost) {
        // ✅ 余额充足
        // 3. 原子扣费
        playerGold -= cost;

        // 4. FSM 状态转换: S_WAIT_PAY -> S_PLAYING
        transitionWaitPayToPlaying();

        return new PayResult(true, playerGold);
    } else {
        // ❌ 余额不足
        // FSM 保持在 S_WAIT_PAY 状态
        return new PayResult(false, playerGold);
    }
}

export function handleChapterSelect(chapterCode: i32): bool {
    if (chapterCode == 0) return false;
    return true;
}

/**
 * 重置玩家属性 (用于测试)
 */
export function resetPlayerAttribute(): void {
    playerAttribute = 10;
    playerGold = 100;
}
