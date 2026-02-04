/**
 * Story Memory Protocol - Shared Memory Structures
 * 定义 JS 与 WASM 之间的内存协议
 */

// ==================== Input Buffer Structure ====================

/**
 * Input Buffer Layout (共 16 bytes)
 * 
 * Offset | Size | Type  | Field          | Description
 * -------|------|-------|----------------|------------------
 * 0      | 1    | u8    | choice_idx     | 选项索引 (0-255)
 * 1      | 1    | u8    | action         | 动作类型 (0: 选择, 1: 支付)
 * 2      | 2    | -     | padding        | 对齐填充
 * 4      | 4    | i32   | val            | 数值 (required_attr 或 cost)
 * 8      | 8    | -     | reserved       | 保留字段
 */
export const INPUT_BUFFER_SIZE: i32 = 16;
export const INPUT_OFFSET_CHOICE_IDX: i32 = 0;
export const INPUT_OFFSET_ACTION: i32 = 1;
export const INPUT_OFFSET_VAL: i32 = 4;

export enum InputAction {
    CHOICE = 0,
    PAY = 1,
    CHAPTER_SELECT = 2
}

export enum PayAction {
    NONE = 0,
    CONFIRM = 1
}

// ==================== Output Buffer Structure ====================

/**
 * Output Buffer Layout (共 32 bytes)
 * 
 * Offset | Size | Type     | Field          | Description
 * -------|------|----------|----------------|------------------
 * 0      | 1    | bool     | success        | 校验结果 (0/1)
 * 1      | 3    | -        | padding        | 对齐填充
 * 4      | 4    | i32      | bonus_count    | 奖励数量
 * 8      | 4    | i32      | bonus_0        | 奖励项1 (金币) / 余额
 * 12     | 4    | i32      | bonus_1        | 奖励项2 (经验)
 * 16     | 16   | -        | reserved       | 保留字段
 */
export const OUTPUT_BUFFER_SIZE: i32 = 32;
export const OUTPUT_OFFSET_SUCCESS: i32 = 0;
export const OUTPUT_OFFSET_BONUS_COUNT: i32 = 4;
export const OUTPUT_OFFSET_BONUS_0: i32 = 8;
export const OUTPUT_OFFSET_BONUS_1: i32 = 12;
export const OUTPUT_OFFSET_BALANCE: i32 = 8; // 复用 bonus_0 存储余额

// ==================== Global Buffers ====================

// 分配静态内存缓冲区
const inputBuffer = memory.data(INPUT_BUFFER_SIZE);
const outputBuffer = memory.data(OUTPUT_BUFFER_SIZE);

/**
 * 获取 Input Buffer 指针
 */
export function getInputBufferPtr(): usize {
    return inputBuffer;
}

/**
 * 获取 Output Buffer 指针
 */
export function getOutputBufferPtr(): usize {
    return outputBuffer;
}

/**
 * 从 Input Buffer 读取选择数据
 */
export function readChoiceFromInput(): ChoiceInput {
    const choiceIdx = load<u8>(inputBuffer + INPUT_OFFSET_CHOICE_IDX);
    const requiredAttr = load<i32>(inputBuffer + INPUT_OFFSET_VAL);
    return new ChoiceInput(choiceIdx, requiredAttr);
}

/**
 * 从 Input Buffer 读取支付数据
 */
export function readPayFromInput(): PayInput {
    const action = load<u8>(inputBuffer + INPUT_OFFSET_ACTION);
    const cost = load<i32>(inputBuffer + INPUT_OFFSET_VAL);
    return new PayInput(action, cost);
}

/**
 * 从 Input Buffer 读取章节选择数据
 */
export function readChapterSelectFromInput(): ChapterSelectInput {
    const action = load<u8>(inputBuffer + INPUT_OFFSET_ACTION);
    if (action != InputAction.CHAPTER_SELECT) return new ChapterSelectInput(0);
    const chapterCode = load<i32>(inputBuffer + INPUT_OFFSET_VAL);
    return new ChapterSelectInput(chapterCode);
}

/**
 * 将结果写入 Output Buffer
 */
export function writeResultToOutput(success: bool, bonus: Array<i32>): void {
    // 写入成功标志
    store<u8>(outputBuffer + OUTPUT_OFFSET_SUCCESS, success ? 1 : 0);

    // 写入奖励数量
    const bonusCount = bonus.length;
    store<i32>(outputBuffer + OUTPUT_OFFSET_BONUS_COUNT, bonusCount);

    // 写入奖励数据 (最多支持2个)
    if (bonusCount > 0) {
        store<i32>(outputBuffer + OUTPUT_OFFSET_BONUS_0, bonus[0]);
    }
    if (bonusCount > 1) {
        store<i32>(outputBuffer + OUTPUT_OFFSET_BONUS_1, bonus[1]);
    }
}

/**
 * 将支付结果写入 Output Buffer
 */
export function writePayResultToOutput(success: bool, balance: i32): void {
    store<u8>(outputBuffer + OUTPUT_OFFSET_SUCCESS, success ? 1 : 0);
    store<i32>(outputBuffer + OUTPUT_OFFSET_BALANCE, balance);
}

/**
 * 清空 Input/Output 缓冲区
 */
export function clearBuffers(): void {
    memory.fill(inputBuffer, 0, INPUT_BUFFER_SIZE);
    memory.fill(outputBuffer, 0, OUTPUT_BUFFER_SIZE);
}

// ==================== Helper Structures ====================

/**
 * Choice Input 数据结构
 */
export class ChoiceInput {
    choiceIdx: u8;
    requiredAttr: i32;

    constructor(choiceIdx: u8, requiredAttr: i32) {
        this.choiceIdx = choiceIdx;
        this.requiredAttr = requiredAttr;
    }
}

/**
 * Pay Input 数据结构
 */
export class PayInput {
    action: u8;
    cost: i32;

    constructor(action: u8, cost: i32) {
        this.action = action;
        this.cost = cost;
    }
}

/**
 * ChapterSelect Input 数据结构
 */
export class ChapterSelectInput {
    chapterCode: i32;

    constructor(chapterCode: i32) {
        this.chapterCode = chapterCode;
    }
}
