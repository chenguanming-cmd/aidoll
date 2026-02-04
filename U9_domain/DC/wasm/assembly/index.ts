// U9_domain/DC/wasm/assembly/index.ts
import * as story_fsm from './story/StoryFSM';
import * as story_logic from './story/StoryLogic';
import * as story_protocol from './story/StoryProtocol';
import * as interact_logic from './interact/InteractLogic';
import * as interact_protocol from './interact/InteractProtocol';
import * as chat_fsm from './chat/ChatFSM';
import * as chat_logic from './chat/ChatLogic';
import * as chat_protocol from './chat/ChatProtocol';

// 定义 Pack 结构
class Pack {
    id: string;
    trigger: string;
    constructor(id: string, trigger: string) {
        this.id = id;
        this.trigger = trigger;
    }
}

const packs = new Array<Pack>();

// 导出函数：获取 String 类型的内部 ID (用于手动分配)
export function getStringId(): u32 {
    return idof<string>();
}

// 导出函数：初始化
export function init(): void {
    // 清空现有数据
    while (packs.length > 0) packs.pop();
}

// 导出函数：注册 Pack
export function registerPack(id: string, trigger: string): void {
    packs.push(new Pack(id, trigger));
}

// 模拟指令缓冲区
// [type, priority, cancelable]
const commandBuffer = new Array<i32>();
const commandStrings = new Array<string>();

// 导出函数：接收触发器并匹配
export function dispatch(trigger: string): void {
    if (trigger == 'STORY_NEXT') {
        kernel_story_next();
        return;
    }

    for (let i = 0; i < packs.length; i++) {
        const p = packs[i];
        // 简单的包含匹配 (MVP 逻辑)
        if (trigger == p.trigger || trigger.includes(p.trigger)) {
            // 生成 LOAD_PACK 指令
            commandBuffer.push(1); // Type: LOAD_PACK
            commandStrings.push(p.id);
            commandBuffer.push(4); // Priority (默认)
            commandBuffer.push(1); // Cancelable (默认)
        }
    }
}

// 导出函数：获取指令数量
export function getCommandCount(): i32 {
    return commandStrings.length;
}

// 导出函数：获取指令字段
export function getCommandField(index: i32, field: i32): i32 {
    // field: 0=type, 1=priority, 2=cancelable
    const ptr = index * 3 + field;
    if (ptr >= commandBuffer.length) return -1;
    return commandBuffer[ptr];
}

// 导出函数：获取指令关联的字符串 (PackId)
export function getCommandString(index: i32): string {
    if (index >= commandStrings.length) return "";
    return commandStrings[index];
}

// 导出函数：设置运行时上下文 (JSON)
export function setContextJson(json: string): void {
    // 目前仅存储，后续可用于复杂逻辑
}


// 导出函数：清空指令缓冲区
export function clearCommands(): void {
    while (commandBuffer.length > 0) commandBuffer.pop();
    while (commandStrings.length > 0) commandStrings.pop();
}

function kernel_story_next(): void {
    // TODO: 实现剧情推进逻辑
}

// ==================== T03 Dispatch Controller ====================

class Route {
    id: string; // beatId + "_" + choiceCode
    targetScriptId: string;
    packId: string;
    constructor(id: string, targetScriptId: string, packId: string) {
        this.id = id;
        this.targetScriptId = targetScriptId;
        this.packId = packId;
    }
}

const routes = new Array<Route>();

/**
 * 导出函数：注册路由规则
 */
export function registerRoute(id: string, targetScriptId: string, packId: string): void {
    routes.push(new Route(id, targetScriptId, packId));
}

/**
 * 导出函数：执行分支分发
 * 职责：匹配 beat_id + choice_code，路由至 target_script_id
 */
export function dispatchBranch(choiceCode: string, nodePtr: u32): void {
    const beatId = inferBeatId(nodePtr);
    const routeKey = beatId + "_" + choiceCode;

    for (let i = 0; i < routes.length; i++) {
        const r = routes[i];
        // 兼容性匹配：尝试 "A08_TASK" 格式 或 直接匹配 "A0800000611" 格式
        if (r.id == routeKey || r.id == choiceCode) {
            // 生成 VCH_BRANCH_SWITCH 指令 (Type: 101)
            commandBuffer.push(101); // Type: VCH_BRANCH_SWITCH
            commandStrings.push(r.targetScriptId); // new_script_id
            commandStrings.push(r.packId); // pack_id
            commandBuffer.push(1); // timeline_reset: true
            return;
        }
    }
}

function inferBeatId(nodePtr: u32): string {
    if (nodePtr >= 800 && nodePtr < 900) return "A08";
    if (nodePtr >= 1400 && nodePtr < 1500) return "A14";
    if (nodePtr >= 2000 && nodePtr < 2100) return "A20";
    if (nodePtr >= 2600 && nodePtr < 2700) return "A26";
    return "A01";
}

// 修改 getCommandsJson 以支持多字符串和新类型
export function getCommandsJson(): string {
    let json = "[";
    let strIdx = 0;
    let cmdIdx = 0;

    // 注意：这里的逻辑需要与 commandBuffer 的推入顺序严格对齐
    // 这是一个简化的演示，实际系统中建议使用更健壮的序列化
    while (cmdIdx < commandBuffer.length) {
        const type = commandBuffer[cmdIdx];
        if (type == 1) { // LOAD_PACK
            const packId = commandStrings[strIdx++];
            const priority = commandBuffer[cmdIdx + 1];
            const cancelable = commandBuffer[cmdIdx + 2];
            json += `{"type":${type},"packId":"${packId}","priority":${priority},"cancelable":${cancelable}}`;
            cmdIdx += 3;
        } else if (type == 101) { // VCH_BRANCH_SWITCH
            const newScriptId = commandStrings[strIdx++];
            const packId = commandStrings[strIdx++];
            const timelineReset = commandBuffer[cmdIdx + 1];
            json += `{"type":${type},"newScriptId":"${newScriptId}","packId":"${packId}","timelineReset":${timelineReset}}`;
            cmdIdx += 2;
        } else if (type == 100) { // V_FRAME_DATA
            const textPtr = commandStrings[strIdx++];
            const nextState = commandBuffer[cmdIdx + 1];
            const currentPtr = commandBuffer[cmdIdx + 2];
            json += `{"type":${type},"textPtr":"${textPtr}","nextState":${nextState},"currentPtr":${currentPtr}}`;
            cmdIdx += 3;
        } else {
            cmdIdx++; // 跳过未知
        }

        if (cmdIdx < commandBuffer.length) json += ",";
    }
    json += "]";
    return json;
}

// ==================== Story Module Exports ====================

export function story_get_input_ptr(): usize {
    return story_protocol.getInputBufferPtr();
}

export function story_get_output_ptr(): usize {
    return story_protocol.getOutputBufferPtr();
}

export function story_handle_choice(): void {
    const input = story_protocol.readChoiceFromInput();
    const result = story_logic.handleChoice(input.choiceIdx, input.requiredAttr);
    story_protocol.writeResultToOutput(result.success, result.bonus);
}

export function story_handle_confirm_cost(): void {
    const input = story_protocol.readPayFromInput();
    const result = story_logic.handleConfirmCost(input.cost);
    story_protocol.writePayResultToOutput(result.ok, result.bal);
}

export function story_handle_chapter_select(): void {
    const input = story_protocol.readChapterSelectFromInput();
    const ok = story_logic.handleChapterSelect(input.chapterCode);
    story_protocol.writePayResultToOutput(ok, 0);
}

export function story_set_player_attr(val: i32): void {
    story_logic.setPlayerAttribute(val);
}

export function story_get_player_attr(): i32 {
    return story_logic.getPlayerAttribute();
}

export function story_set_player_gold(val: i32): void {
    story_logic.setPlayerGold(val);
}

export function story_get_player_gold(): i32 {
    return story_logic.getPlayerGold();
}

export function story_get_fsm_state(): i32 {
    return story_fsm.getFSMState() as i32;
}

export function story_set_fsm_state(state: i32): void {
    story_fsm.setFSMState(state as story_fsm.StoryState);
}

export function story_transition_to_branching(): void {
    story_fsm.transitionToBranching();
}

export function story_transition_to_wait_pay(): void {
    story_fsm.transitionToWaitPay();
}

export function story_clear_buffers(): void {
    story_protocol.clearBuffers();
}

// ==================== Interact Module Exports ====================

export function interact_get_input_ptr(): usize {
    return interact_protocol.getInputBufferPtr();
}

export function interact_get_output_ptr(): usize {
    return interact_protocol.getOutputBufferPtr();
}

export function interact_handle_touch(): void {
    const input = interact_protocol.readTouchFromInput();
    const result = interact_logic.handleTouch(input.part, input.nowMs);
    interact_protocol.writeReactToOutput(result.ok, result.motion, result.voice, result.aff);
}

export function interact_get_affection(): i32 {
    return interact_logic.getAffection();
}

export function interact_set_affection(val: i32): void {
    interact_logic.setAffection(val);
}

export function interact_get_fsm_state(): i32 {
    return interact_logic.getFSMState();
}

export function interact_clear_buffers(): void {
    interact_protocol.clearBuffers();
}

// ==================== Chat Module Exports ====================

export function chat_get_input_ptr(): usize {
    return chat_protocol.getInputBufferPtr();
}

export function chat_get_output_ptr(): usize {
    return chat_protocol.getOutputBufferPtr();
}

export function chat_get_fsm_state(): i32 {
    return chat_fsm.getState() as i32;
}

export function chat_handle_select_char(): void {
    const input = chat_protocol.readSelectCharFromInput();
    if (input.charPtr == 0) {
        chat_protocol.writeStreamToOutput(false, false, chat_fsm.getState() as i32, 0, 0, 0);
        return;
    }
    const charId = changetype<string>(input.charPtr);
    chat_logic.setCharacter(charId);
    chat_protocol.writeStreamToOutput(true, false, chat_fsm.getState() as i32, 0, 0, 0);
}

export function chat_handle_send(): void {
    const input = chat_protocol.readSendFromInput();
    if (input.textPtr == 0) {
        chat_protocol.writeStreamToOutput(false, false, chat_fsm.getState() as i32, 0, 0, 0);
        return;
    }
    const text = changetype<string>(input.textPtr);
    chat_logic.startSend(text);
    chat_protocol.writeStreamToOutput(true, false, chat_fsm.getState() as i32, 0, chat_logic.getStreamPos(), chat_logic.getTotalLen());
}

export function chat_handle_send_with_reply(): void {
    const input = chat_protocol.readSendWithReplyFromInput();
    if (input.userTextPtr == 0 || input.replyTextPtr == 0) {
        chat_protocol.writeStreamToOutput(false, false, chat_fsm.getState() as i32, 0, 0, 0);
        return;
    }
    const userText = changetype<string>(input.userTextPtr);
    const replyText = changetype<string>(input.replyTextPtr);
    chat_logic.startSendWithReply(userText, replyText);
    chat_protocol.writeStreamToOutput(true, false, chat_fsm.getState() as i32, 0, chat_logic.getStreamPos(), chat_logic.getTotalLen());
}

export function chat_handle_stream_step(): void {
    const input = chat_protocol.readStreamFromInput();
    const chunk = chat_logic.streamNext(input.maxChars);
    const done = chat_logic.isDone();
    const ptr = chunk.length > 0 ? changetype<u32>(chunk) : 0;
    chat_protocol.writeStreamToOutput(true, done, chat_fsm.getState() as i32, ptr, chat_logic.getStreamPos(), chat_logic.getTotalLen());
}

export function chat_clear_buffers(): void {
    chat_protocol.clearBuffers();
}

// ==================== Strategy Module Exports (M_06) ====================

enum LevelUpState {
    S_Idle = 0,
    S_Preview = 1,
    S_Committing = 2,
}

const LEVELUP_SIM_MAX_MATS: i32 = 1024;
const LEVELUP_SIM_INPUT_BUFFER_SIZE: i32 = 2 + LEVELUP_SIM_MAX_MATS * 2;
const LEVELUP_SIM_OUTPUT_BUFFER_SIZE: i32 = 24;
const LEVELUP_COMMIT_INPUT_BUFFER_SIZE: i32 = 4;
const LEVELUP_COMMIT_OUTPUT_BUFFER_SIZE: i32 = 24;

const levelupSimInputBuffer = memory.data(LEVELUP_SIM_INPUT_BUFFER_SIZE);
const levelupSimOutputBuffer = memory.data(LEVELUP_SIM_OUTPUT_BUFFER_SIZE);
const levelupCommitInputBuffer = memory.data(LEVELUP_COMMIT_INPUT_BUFFER_SIZE);
const levelupCommitOutputBuffer = memory.data(LEVELUP_COMMIT_OUTPUT_BUFFER_SIZE);
const levelupCachedMatIdsBuffer = memory.data(LEVELUP_SIM_MAX_MATS * 2);

let levelupFsmState: LevelUpState = LevelUpState.S_Idle;
let levelupLv: u8 = 1;
let levelupExp: i32 = 0;
let levelupAttr0: i32 = 10;
let levelupAttr1: i32 = 10;
let levelupAttr2: i32 = 100;
let levelupPow: u32 = 0;

let levelupPrevLv: u8 = 1;
let levelupPrevExp: i32 = 0;
let levelupPrevAttr0: i32 = 10;
let levelupPrevAttr1: i32 = 10;
let levelupPrevAttr2: i32 = 100;
let levelupPrevPow: u32 = 0;
let levelupCachedMatCount: u16 = 0;

function clampU8(v: i32): u8 {
    if (v < 0) return 0;
    if (v > 255) return 255;
    return v as u8;
}

function powFormula(lv: u8, a0: i32, a1: i32, a2: i32): u32 {
    const level = lv as i32;
    const pow = a0 * 2 + a1 + (a2 / 10) + level * 50;
    return pow < 0 ? 0 : pow as u32;
}

function expFromMatId(id: u16): i32 {
    const base = (id % 25) + 1;
    return (base as i32) * 4;
}

function levelupWritePrevToOutput(outPtr: usize, lv: u8, exp: i32, pow: u32, a0: i32, a1: i32, a2: i32): void {
    store<u8>(outPtr + 0, lv);
    store<i32>(outPtr + 4, exp);
    store<u32>(outPtr + 8, pow);
    store<i32>(outPtr + 12, a0);
    store<i32>(outPtr + 16, a1);
    store<i32>(outPtr + 20, a2);
}

export function levelup_sim_get_input_ptr(): usize {
    return levelupSimInputBuffer;
}

export function levelup_sim_get_output_ptr(): usize {
    return levelupSimOutputBuffer;
}

export function levelup_commit_get_input_ptr(): usize {
    return levelupCommitInputBuffer;
}

export function levelup_commit_get_output_ptr(): usize {
    return levelupCommitOutputBuffer;
}

export function levelup_get_fsm_state(): i32 {
    return levelupFsmState as i32;
}

export function levelup_set_char_state(lv: u8, exp: i32, attr0: i32, attr1: i32, attr2: i32): void {
    levelupLv = lv;
    levelupExp = exp;
    levelupAttr0 = attr0;
    levelupAttr1 = attr1;
    levelupAttr2 = attr2;
    levelupPow = powFormula(levelupLv, levelupAttr0, levelupAttr1, levelupAttr2);

    levelupPrevLv = levelupLv;
    levelupPrevExp = levelupExp;
    levelupPrevAttr0 = levelupAttr0;
    levelupPrevAttr1 = levelupAttr1;
    levelupPrevAttr2 = levelupAttr2;
    levelupPrevPow = levelupPow;
    levelupCachedMatCount = 0;
    levelupFsmState = LevelUpState.S_Idle;
}

export function levelup_get_lv(): i32 {
    return levelupLv as i32;
}

export function levelup_get_exp(): i32 {
    return levelupExp;
}

export function levelup_get_pow(): u32 {
    return levelupPow;
}

export function levelup_get_attr(index: i32): i32 {
    if (index == 0) return levelupAttr0;
    if (index == 1) return levelupAttr1;
    if (index == 2) return levelupAttr2;
    return 0;
}

export function levelup_handle_sim(): void {
    if (levelupFsmState == LevelUpState.S_Committing) {
        levelupWritePrevToOutput(levelupSimOutputBuffer, levelupLv, levelupExp, levelupPow, levelupAttr0, levelupAttr1, levelupAttr2);
        return;
    }

    let count = load<u16>(levelupSimInputBuffer);
    if (count as i32 > LEVELUP_SIM_MAX_MATS) count = LEVELUP_SIM_MAX_MATS as u16;

    let gained: i32 = 0;
    for (let i = 0; i < (count as i32); i++) {
        const id = load<u16>(levelupSimInputBuffer + 2 + i * 2);
        store<u16>(levelupCachedMatIdsBuffer + i * 2, id);
        gained += expFromMatId(id);
    }
    levelupCachedMatCount = count;

    const maxLv: i32 = 80;
    let lvAfter: i32 = levelupLv as i32;
    let expAfter: i32 = levelupExp + gained;
    while (lvAfter < maxLv && expAfter >= 100) {
        expAfter -= 100;
        lvAfter += 1;
    }

    const a0 = levelupAttr0 + gained;
    const a1 = levelupAttr1 + (gained / 2);
    const a2 = levelupAttr2 + gained * 5;
    const lvU8 = clampU8(lvAfter);
    const pow = powFormula(lvU8, a0, a1, a2);

    levelupPrevLv = lvU8;
    levelupPrevExp = expAfter;
    levelupPrevAttr0 = a0;
    levelupPrevAttr1 = a1;
    levelupPrevAttr2 = a2;
    levelupPrevPow = pow;
    levelupFsmState = LevelUpState.S_Preview;

    levelupWritePrevToOutput(levelupSimOutputBuffer, levelupPrevLv, levelupPrevExp, levelupPrevPow, levelupPrevAttr0, levelupPrevAttr1, levelupPrevAttr2);
}

export function levelup_handle_commit(): void {
    if (levelupFsmState != LevelUpState.S_Preview) {
        levelupWritePrevToOutput(levelupCommitOutputBuffer, levelupLv, levelupExp, levelupPow, levelupAttr0, levelupAttr1, levelupAttr2);
        return;
    }

    levelupFsmState = LevelUpState.S_Committing;

    levelupLv = levelupPrevLv;
    levelupExp = levelupPrevExp;
    levelupAttr0 = levelupPrevAttr0;
    levelupAttr1 = levelupPrevAttr1;
    levelupAttr2 = levelupPrevAttr2;
    levelupPow = levelupPrevPow;

    levelupCachedMatCount = 0;
    levelupFsmState = LevelUpState.S_Idle;

    levelupWritePrevToOutput(levelupCommitOutputBuffer, levelupLv, levelupExp, levelupPow, levelupAttr0, levelupAttr1, levelupAttr2);
}

const SKIN_INPUT_BUFFER_SIZE: i32 = 4;
const SKIN_OUTPUT_BUFFER_SIZE: i32 = 4;
const skinInputBuffer = memory.data(SKIN_INPUT_BUFFER_SIZE);
const skinOutputBuffer = memory.data(SKIN_OUTPUT_BUFFER_SIZE);

const SKIN_MAX: i32 = 512;
const skinUnlock = new StaticArray<u8>(SKIN_MAX);
const skinMinLv = new StaticArray<u8>(SKIN_MAX);
let skinPlayerLv: u8 = 1;
let skinCurrentId: u16 = 1;

export function skin_get_input_ptr(): usize {
    return skinInputBuffer;
}

export function skin_get_output_ptr(): usize {
    return skinOutputBuffer;
}

export function skin_set_player_lv(lv: u8): void {
    skinPlayerLv = lv;
}

export function skin_set_unlock(id: u16, unlocked: u8): void {
    const idx = id as i32;
    if (idx < 0 || idx >= SKIN_MAX) return;
    unchecked(skinUnlock[idx] = unlocked);
}

export function skin_set_min_lv(id: u16, minLv: u8): void {
    const idx = id as i32;
    if (idx < 0 || idx >= SKIN_MAX) return;
    unchecked(skinMinLv[idx] = minLv);
}

export function skin_get_current_id(): u16 {
    return skinCurrentId;
}

export function skin_handle_switch(): void {
    const id = load<u16>(skinInputBuffer);
    const idx = id as i32;
    let ok: u8 = 0;

    if (idx >= 0 && idx < SKIN_MAX) {
        const unlocked = unchecked(skinUnlock[idx]);
        const minLv = unchecked(skinMinLv[idx]);
        if (unlocked == 1 && (skinPlayerLv as i32) >= (minLv as i32)) {
            ok = 1;
            skinCurrentId = id;
        }
    }

    store<u8>(skinOutputBuffer + 0, ok);
    store<u16>(skinOutputBuffer + 2, skinCurrentId);
}

// ==================== Rhythm Game Module Exports (M_04) ====================

enum M04State {
    S_Ready = 0,
    S_Playing = 1,
    S_Paused = 2,
    S_End = 3,
}

enum M04Judge {
    J_None = 0,
    J_Perfect = 1,
    J_Good = 2,
    J_Miss = 3,
}

const M04_MAX_BEATS: i32 = 8192;
const M04_INIT_INPUT_BUFFER_SIZE: i32 = 12 + M04_MAX_BEATS * 4;
const M04_OUTPUT_BUFFER_SIZE: i32 = 48;

const m04InputBuffer = memory.data(M04_INIT_INPUT_BUFFER_SIZE);
const m04OutputBuffer = memory.data(M04_OUTPUT_BUFFER_SIZE);
const m04BeatTimesBuffer = memory.data(M04_MAX_BEATS * 4);
const m04BeatFlags = new StaticArray<u8>(M04_MAX_BEATS);

const M04_HIT_P: u32 = 50;
const M04_HIT_G: u32 = 100;
const M04_HIT_MISS: u32 = 150;

let m04State: M04State = M04State.S_Ready;
let m04Seed: u32 = 0;
let m04LengthMs: u32 = 1;
let m04BeatCount: u16 = 0;
let m04TimeMs: u32 = 0;
let m04Cursor: u16 = 0;

let m04LastJudge: M04Judge = M04Judge.J_None;
let m04Score: i32 = 0;
let m04Combo: i32 = 0;
let m04MaxCombo: i32 = 0;
let m04PerfectCount: i32 = 0;
let m04GoodCount: i32 = 0;
let m04MissCount: i32 = 0;

function m04AbsDiff(a: u32, b: u32): u32 {
    return a >= b ? (a - b) : (b - a);
}

function m04ClampU16(v: i32): u16 {
    if (v < 0) return 0;
    if (v > 65535) return 65535;
    return v as u16;
}

function m04Token(): u32 {
    const s = m04Seed ^ (m04Score as u32) ^ ((m04PerfectCount as u32) << 1) ^ ((m04GoodCount as u32) << 2) ^ ((m04MissCount as u32) << 3) ^ ((m04MaxCombo as u32) << 4) ^ m04TimeMs;
    return (s * 2654435761) as u32;
}

function m04ProgressPermille(): u32 {
    const len = m04LengthMs > 0 ? m04LengthMs : 1;
    const p = (m04TimeMs * 1000) / len;
    if (p > 1000) return 1000;
    return p;
}

function m04WriteOutput(): void {
    store<i32>(m04OutputBuffer + 0, m04State as i32);
    store<i32>(m04OutputBuffer + 4, m04LastJudge as i32);
    store<i32>(m04OutputBuffer + 8, m04Score);
    store<i32>(m04OutputBuffer + 12, m04Combo);
    store<i32>(m04OutputBuffer + 16, m04MaxCombo);
    store<i32>(m04OutputBuffer + 20, m04PerfectCount);
    store<i32>(m04OutputBuffer + 24, m04GoodCount);
    store<i32>(m04OutputBuffer + 28, m04MissCount);
    store<u32>(m04OutputBuffer + 32, m04TimeMs);
    store<u32>(m04OutputBuffer + 36, m04ProgressPermille());
    store<u32>(m04OutputBuffer + 40, m04Token());
    store<u32>(m04OutputBuffer + 44, m04BeatCount as u32);
}

function m04ResetCounters(): void {
    m04LastJudge = M04Judge.J_None;
    m04Score = 0;
    m04Combo = 0;
    m04MaxCombo = 0;
    m04PerfectCount = 0;
    m04GoodCount = 0;
    m04MissCount = 0;
    m04Cursor = 0;
    for (let i = 0; i < (m04BeatCount as i32); i++) unchecked(m04BeatFlags[i] = 0);
}

export function m04_get_input_ptr(): usize {
    return m04InputBuffer;
}

export function m04_get_output_ptr(): usize {
    return m04OutputBuffer;
}

export function m04_get_fsm_state(): i32 {
    return m04State as i32;
}

export function m04_reset(): void {
    m04State = M04State.S_Ready;
    m04TimeMs = 0;
    m04ResetCounters();
    m04WriteOutput();
}

export function m04_init(): void {
    const lengthMs = load<u32>(m04InputBuffer + 0);
    const seed = load<u32>(m04InputBuffer + 4);
    let count = load<u16>(m04InputBuffer + 8);
    if (count as i32 > M04_MAX_BEATS) count = M04_MAX_BEATS as u16;
    m04LengthMs = lengthMs > 0 ? lengthMs : 1;
    m04Seed = seed;
    m04BeatCount = count;
    for (let i = 0; i < (count as i32); i++) {
        const t = load<u32>(m04InputBuffer + 12 + i * 4);
        store<u32>(m04BeatTimesBuffer + i * 4, t);
        unchecked(m04BeatFlags[i] = 0);
    }
    m04State = M04State.S_Ready;
    m04TimeMs = 0;
    m04ResetCounters();
    m04WriteOutput();
}

export function m04_start(): void {
    if (m04State != M04State.S_Ready && m04State != M04State.S_End) {
        m04WriteOutput();
        return;
    }
    m04State = M04State.S_Playing;
    m04TimeMs = 0;
    m04ResetCounters();
    m04WriteOutput();
}

export function m04_pause(): void {
    if (m04State == M04State.S_Playing) m04State = M04State.S_Paused;
    m04WriteOutput();
}

export function m04_resume(): void {
    if (m04State == M04State.S_Paused) m04State = M04State.S_Playing;
    m04WriteOutput();
}

export function m04_tick(): void {
    const nowMs = load<u32>(m04InputBuffer + 0);
    if (m04State != M04State.S_Playing) {
        m04WriteOutput();
        return;
    }

    m04TimeMs = nowMs;
    m04LastJudge = M04Judge.J_None;

    while ((m04Cursor as i32) < (m04BeatCount as i32)) {
        const idx = m04Cursor as i32;
        const flag = unchecked(m04BeatFlags[idx]);
        const bt = load<u32>(m04BeatTimesBuffer + idx * 4);
        if (flag != 0) {
            m04Cursor = m04ClampU16(idx + 1);
            continue;
        }
        if (m04TimeMs > bt + M04_HIT_MISS) {
            unchecked(m04BeatFlags[idx] = 2);
            m04MissCount += 1;
            m04Combo = 0;
            m04LastJudge = M04Judge.J_Miss;
            m04Cursor = m04ClampU16(idx + 1);
            continue;
        }
        break;
    }

    if (m04TimeMs >= m04LengthMs) {
        m04State = M04State.S_End;
    }

    m04WriteOutput();
}

export function m04_input_hit(): void {
    const inputTimeMs = load<u32>(m04InputBuffer + 0);
    if (m04State != M04State.S_Playing) {
        m04WriteOutput();
        return;
    }

    let bestIdx: i32 = -1;
    let bestDiff: u32 = 0xFFFFFFFF;

    const c = m04BeatCount as i32;
    let start = (m04Cursor as i32) - 4;
    let end = (m04Cursor as i32) + 16;
    if (start < 0) start = 0;
    if (end > c) end = c;

    for (let i = start; i < end; i++) {
        const flag = unchecked(m04BeatFlags[i]);
        if (flag != 0) continue;
        const bt = load<u32>(m04BeatTimesBuffer + i * 4);
        const d = m04AbsDiff(inputTimeMs, bt);
        if (d < bestDiff) {
            bestDiff = d;
            bestIdx = i;
        }
    }

    if (bestIdx < 0) {
        m04LastJudge = M04Judge.J_Miss;
        m04Combo = 0;
        m04WriteOutput();
        return;
    }

    if (bestDiff <= M04_HIT_P) {
        unchecked(m04BeatFlags[bestIdx] = 1);
        m04LastJudge = M04Judge.J_Perfect;
        m04PerfectCount += 1;
        m04Combo += 1;
        if (m04Combo > m04MaxCombo) m04MaxCombo = m04Combo;
        const mult = m04Combo > 0 ? m04Combo : 1;
        m04Score += 50 * mult;
    } else if (bestDiff <= M04_HIT_G) {
        unchecked(m04BeatFlags[bestIdx] = 1);
        m04LastJudge = M04Judge.J_Good;
        m04GoodCount += 1;
        m04Combo += 1;
        if (m04Combo > m04MaxCombo) m04MaxCombo = m04Combo;
        const mult = m04Combo > 0 ? m04Combo : 1;
        m04Score += 10 * mult;
    } else {
        m04LastJudge = M04Judge.J_Miss;
        m04Combo = 0;
    }

    while ((m04Cursor as i32) < c && unchecked(m04BeatFlags[m04Cursor as i32]) != 0) {
        m04Cursor = m04ClampU16((m04Cursor as i32) + 1);
    }

    m04WriteOutput();
}

export enum GuiOpCode {
    OP_BEGIN_FRAME = 1,
    OP_END_FRAME = 2,
    OP_SET_TRANSFORM = 3,
    OP_DRAW_IMG = 4,
    OP_DRAW_TEXT = 5,
    OP_DRAW_RECT = 6,
    OP_SET_TEXT_STYLE = 7,
    OP_DRAW_ROUNDED_RECT = 8,
    OP_DRAW_LINEAR_GRADIENT_RECT = 9,
    OP_SET_GLOBAL_ALPHA = 10,
    OP_SAVE = 11,
    OP_RESTORE = 12,
    OP_CLIP_RECT = 13,
    OP_DRAW_ICON_TEXT_CENTERED = 14,
    OP_DRAW_TEXT_CARET = 15,
    OP_SET_SHADOW = 16,
}

enum GuiFontFamily {
    UbuntuRegular = 0,
    UbuntuBold = 1,
    Roboto = 2,
    Helvetica = 3,
    System = 4,
}

enum GuiTextAlign {
    Left = 0,
    Center = 1,
    Right = 2,
}

enum GuiTextBaseline {
    Top = 0,
    Middle = 1,
    Alphabetic = 2,
    Bottom = 3,
}

const GUI_PROTOCOL_MAGIC: u32 = 0x31495547;
const GUI_PROTOCOL_VERSION: u32 = 1;
const GUI_LAYOUT_U32: i32 = 8;
const guiLayout = memory.data(GUI_LAYOUT_U32 * 4);

const GUI_CMD_BUFFER_BYTES: i32 = 1024 * 1024;
const guiCmdBuffer = memory.data(GUI_CMD_BUFFER_BYTES);
const GUI_CMD_CAP_U32: u32 = ((GUI_CMD_BUFFER_BYTES - 4) / 4) as u32;

const GUI_STR_POOL_BYTES: i32 = 256 * 1024;
const guiStrPool = memory.data(GUI_STR_POOL_BYTES);
const GUI_STR_CAP_BYTES: u32 = (GUI_STR_POOL_BYTES - 4) as u32;

const GUI_ASSET_REG_BYTES: i32 = 64 * 1024;
const guiAssetRegistry = memory.data(GUI_ASSET_REG_BYTES);
const GUI_ASSET_CAP_U32: u32 = ((GUI_ASSET_REG_BYTES - 4) / 4) as u32;

let guiProtocolInited: bool = false;
let guiNowMs: u32 = 0;
let guiPhoneText: string = "";
let guiCodeText: string = "";
let guiPhoneError: string = "";
let guiLoginError: string = "";
let guiFlags: u32 = 0;
let guiSendCooldownUntilMs: u32 = 0;
let guiFocus: i32 = 0;
let guiLastAction: i32 = 0;

const GUI_FLAG_SENDING: u32 = 1 << 0;
const GUI_FLAG_LOGGING: u32 = 1 << 1;
const GUI_FLAG_SOCIAL_LOGGING: u32 = 1 << 2;
const GUI_FLAG_CODE_SENT: u32 = 1 << 3;
const GUI_FLAG_SEND_DISABLED: u32 = 1 << 4;
const GUI_FLAG_LOGIN_DISABLED: u32 = 1 << 5;

function guiCmdLenPtr(): usize {
    return guiCmdBuffer;
}

function guiCmdStreamPtr(): usize {
    return guiCmdBuffer + 4;
}

function guiStrUsedPtr(): usize {
    return guiStrPool;
}

function guiStrDataPtr(): usize {
    return guiStrPool + 4;
}

function guiCmdReset(): void {
    store<u32>(guiCmdLenPtr(), 0);
}

function guiCmdPush(v: u32): void {
    const len = load<u32>(guiCmdLenPtr());
    if (len >= GUI_CMD_CAP_U32) return;
    store<u32>(guiCmdStreamPtr() + (len as usize) * 4, v);
    store<u32>(guiCmdLenPtr(), len + 1);
}

function guiStrReset(): void {
    store<u32>(guiStrUsedPtr(), 0);
}

function guiStrWriteAsciiUtf8(text: string): u32 {
    const used = load<u32>(guiStrUsedPtr());
    const byteLen = text.length as u32;
    const need = 4 + byteLen;
    if (used + need > GUI_STR_CAP_BYTES) return 0;

    const entryPtr = guiStrDataPtr() + (used as usize);
    store<u32>(entryPtr, byteLen);

    let i: i32 = 0;
    while (i < text.length) {
        const c = text.charCodeAt(i) as u32;
        store<u8>(entryPtr + 4 + (i as usize), (c & 0xFF) as u8);
        i++;
    }

    store<u32>(guiStrUsedPtr(), used + need);
    return (entryPtr + 4) as u32;
}

function guiSetTextStyle(sizePx: u32, weight: u32, family: u32, align: u32, baseline: u32): void {
    guiCmdPush(GuiOpCode.OP_SET_TEXT_STYLE as u32);
    guiCmdPush(sizePx);
    guiCmdPush(weight);
    guiCmdPush(family);
    guiCmdPush(align);
    guiCmdPush(baseline);
}

function guiDrawRoundedRect(x: u32, y: u32, w: u32, h: u32, r: u32, color: u32): void {
    guiCmdPush(GuiOpCode.OP_DRAW_ROUNDED_RECT as u32);
    guiCmdPush(x);
    guiCmdPush(y);
    guiCmdPush(w);
    guiCmdPush(h);
    guiCmdPush(r);
    guiCmdPush(color);
}

function guiDrawLinearGradientRect(x: u32, y: u32, w: u32, h: u32, r: u32, colorTop: u32, colorBottom: u32): void {
    guiCmdPush(GuiOpCode.OP_DRAW_LINEAR_GRADIENT_RECT as u32);
    guiCmdPush(x);
    guiCmdPush(y);
    guiCmdPush(w);
    guiCmdPush(h);
    guiCmdPush(r);
    guiCmdPush(colorTop);
    guiCmdPush(colorBottom);
}

function guiSetGlobalAlpha(alpha255: u32): void {
    guiCmdPush(GuiOpCode.OP_SET_GLOBAL_ALPHA as u32);
    guiCmdPush(alpha255);
}

function guiSetShadow(color: u32, blur: u32, offsetX: i32, offsetY: i32): void {
    guiCmdPush(GuiOpCode.OP_SET_SHADOW as u32);
    guiCmdPush(color);
    guiCmdPush(blur);
    guiCmdPush(offsetX as u32);
    guiCmdPush(offsetY as u32);
}

function guiSave(): void {
    guiCmdPush(GuiOpCode.OP_SAVE as u32);
}

function guiRestore(): void {
    guiCmdPush(GuiOpCode.OP_RESTORE as u32);
}

function guiClipRect(x: u32, y: u32, w: u32, h: u32): void {
    guiCmdPush(GuiOpCode.OP_CLIP_RECT as u32);
    guiCmdPush(x);
    guiCmdPush(y);
    guiCmdPush(w);
    guiCmdPush(h);
}

function guiDrawIconTextCentered(
    x: u32,
    y: u32,
    w: u32,
    h: u32,
    iconId: u32,
    iconW: u32,
    iconH: u32,
    iconMargin: u32,
    textPtr: u32,
    textColor: u32
): void {
    guiCmdPush(GuiOpCode.OP_DRAW_ICON_TEXT_CENTERED as u32);
    guiCmdPush(x);
    guiCmdPush(y);
    guiCmdPush(w);
    guiCmdPush(h);
    guiCmdPush(iconId);
    guiCmdPush(iconW);
    guiCmdPush(iconH);
    guiCmdPush(iconMargin);
    guiCmdPush(textPtr);
    guiCmdPush(textColor);
}

function guiDrawTextCaret(baseX: u32, centerY: u32, textPtr: u32, color: u32, caretW: u32, caretH: u32): void {
    guiCmdPush(GuiOpCode.OP_DRAW_TEXT_CARET as u32);
    guiCmdPush(baseX);
    guiCmdPush(centerY);
    guiCmdPush(textPtr);
    guiCmdPush(color);
    guiCmdPush(caretW);
    guiCmdPush(caretH);
}

function guiWriteLayoutOnce(): void {
    if (guiProtocolInited) return;
    store<u32>(guiLayout + 0, GUI_PROTOCOL_MAGIC);
    store<u32>(guiLayout + 4, GUI_PROTOCOL_VERSION);
    store<u32>(guiLayout + 8, guiCmdBuffer as u32);
    store<u32>(guiLayout + 12, GUI_CMD_CAP_U32);
    store<u32>(guiLayout + 16, guiStrPool as u32);
    store<u32>(guiLayout + 20, GUI_STR_CAP_BYTES);
    store<u32>(guiLayout + 24, guiAssetRegistry as u32);
    store<u32>(guiLayout + 28, GUI_ASSET_CAP_U32);
    guiProtocolInited = true;
}

export function gui_protocol_init(): void {
    guiWriteLayoutOnce();
    guiCmdReset();
    guiStrReset();
    store<u32>(guiAssetRegistry, 0);
    guiNowMs = 0;
    guiPhoneText = "";
    guiCodeText = "";
    guiPhoneError = "";
    guiLoginError = "";
    guiFlags = 0;
    guiSendCooldownUntilMs = 0;
    guiFocus = 0;
    guiLastAction = 0;
}

export function gui_set_now_ms(nowMs: u32): void {
    guiNowMs = nowMs;
}

export function gui_set_phone_text(text: string): void {
    guiPhoneText = text;
}

export function gui_set_code_text(text: string): void {
    guiCodeText = text;
}

export function gui_set_phone_error(text: string): void {
    guiPhoneError = text;
}

export function gui_set_login_error(text: string): void {
    guiLoginError = text;
}

export function gui_set_flags(flags: u32): void {
    guiFlags = flags;
}

export function gui_set_send_cooldown_until_ms(untilMs: u32): void {
    guiSendCooldownUntilMs = untilMs;
}

export function gui_consume_action(): i32 {
    const a = guiLastAction;
    guiLastAction = 0;
    return a;
}

function guiBlinkOn(): bool {
    const t = (guiNowMs / 500) as u32;
    return (t & 1) == 0;
}

export function gui_get_layout_ptr(): usize {
    guiWriteLayoutOnce();
    return guiLayout;
}

export function gui_get_cmd_buffer_ptr(): usize {
    guiWriteLayoutOnce();
    return guiCmdBuffer;
}

export function gui_get_str_pool_ptr(): usize {
    guiWriteLayoutOnce();
    return guiStrPool;
}

export function gui_get_asset_registry_ptr(): usize {
    guiWriteLayoutOnce();
    return guiAssetRegistry;
}

export function gui_emit_test_commands(): void {
    gui_protocol_init();

    const colorBg: u32 = 0xFF111827;
    const colorText: u32 = 0xFFFFFFFF;

    const helloPtr = guiStrWriteAsciiUtf8("HELLO_GUI_PROTOCOL");

    guiCmdPush(GuiOpCode.OP_BEGIN_FRAME as u32);

    guiCmdPush(GuiOpCode.OP_DRAW_RECT as u32);
    guiCmdPush(24);
    guiCmdPush(36);
    guiCmdPush(320);
    guiCmdPush(160);
    guiCmdPush(colorBg);

    guiCmdPush(GuiOpCode.OP_DRAW_TEXT as u32);
    guiCmdPush(helloPtr);
    guiCmdPush(40);
    guiCmdPush(80);
    guiCmdPush(colorText);

    guiCmdPush(GuiOpCode.OP_SET_TRANSFORM as u32);
    guiCmdPush(reinterpret<u32>(1.0));
    guiCmdPush(reinterpret<u32>(0.0));
    guiCmdPush(reinterpret<u32>(0.0));
    guiCmdPush(reinterpret<u32>(1.0));
    guiCmdPush(reinterpret<u32>(0.0));
    guiCmdPush(reinterpret<u32>(0.0));

    guiCmdPush(GuiOpCode.OP_END_FRAME as u32);
}

export function gui_pointer_down(x: i32, y: i32, pointerId: i32): void {
    const px = x;
    const py = y;

    const inputX = 35;
    const inputW = 370;
    const inputH0 = 46;
    const inputH1 = 47;
    const gap = 20;

    const titleY = 405;
    const phoneY = titleY + 35;
    const codeY = phoneY + inputH0 + gap;

    const btnW = 91;
    const btnH = 39;
    const btnX = inputX + inputW - 4 - btnW;
    const sendBtnY = phoneY + ((inputH0 - btnH) >> 1);
    const loginBtnY = codeY + ((inputH1 - btnH) >> 1);

    const dividerY = codeY + inputH1 + 85;
    const socialY0 = dividerY + 50;
    const socialH = 44;
    const socialGap = 15;
    const socialX = inputX;
    const socialW = inputW;

    if ((guiFlags & GUI_FLAG_SEND_DISABLED) == 0 && px >= btnX && px <= btnX + btnW && py >= sendBtnY && py <= sendBtnY + btnH) {
        guiLastAction = 3;
        return;
    }

    if ((guiFlags & GUI_FLAG_LOGIN_DISABLED) == 0 && px >= btnX && px <= btnX + btnW && py >= loginBtnY && py <= loginBtnY + btnH) {
        guiLastAction = 4;
        return;
    }

    if (px >= inputX && px <= inputX + inputW && py >= phoneY && py <= phoneY + inputH0) {
        guiFocus = 1;
        guiLastAction = 1;
        return;
    }

    if ((guiFlags & GUI_FLAG_CODE_SENT) != 0 && px >= inputX && px <= inputX + inputW && py >= codeY && py <= codeY + inputH1) {
        guiFocus = 2;
        guiLastAction = 2;
        return;
    }

    const socialDisabled = (guiFlags & (GUI_FLAG_LOGGING | GUI_FLAG_SOCIAL_LOGGING)) != 0;
    if (!socialDisabled && px >= socialX && px <= socialX + socialW && py >= socialY0 && py <= socialY0 + socialH) {
        guiLastAction = 5;
        return;
    }

    if (!socialDisabled && px >= socialX && px <= socialX + socialW && py >= socialY0 + socialH + socialGap && py <= socialY0 + socialH + socialGap + socialH) {
        guiLastAction = 6;
        return;
    }

    const privacyY0 = 906;
    const privacyY1 = 936;
    if (px >= inputX && px <= inputX + inputW && py >= privacyY0 && py <= privacyY1) {
        guiLastAction = 7;
        return;
    }
}

export function gui_emit_login_frame(): void {
    guiWriteLayoutOnce();
    guiCmdReset();
    guiStrReset();

    const colorWhite: u32 = 0xFFFFFFFF;
    const colorBg: u32 = 0xFF3A1C31;
    const colorInput: u32 = 0xFF000000;
    const colorHint: u32 = 0xFF777777;
    const colorText: u32 = 0xFFDCDCDC;
    const colorErr: u32 = 0xFFFF5C5C;
    const colorDivider: u32 = 0x80BBBBBB;
    const alphaFull: u32 = 255;
    const alphaDim: u32 = 153;

    guiCmdPush(GuiOpCode.OP_BEGIN_FRAME as u32);
    guiSetGlobalAlpha(alphaFull);

    guiCmdPush(GuiOpCode.OP_DRAW_RECT as u32);
    guiCmdPush(0);
    guiCmdPush(0);
    guiCmdPush(440);
    guiCmdPush(956);
    guiCmdPush(colorBg);

    guiCmdPush(GuiOpCode.OP_DRAW_IMG as u32);
    guiCmdPush(1);
    guiCmdPush(0);
    guiCmdPush(0);
    guiCmdPush(440);
    guiCmdPush(956);

    guiDrawLinearGradientRect(0, 0, 440, 330, 0, 0xFF000000, 0x00000000);
    guiDrawLinearGradientRect(0, 626, 440, 330, 0, 0x00000000, 0xFF000000);

    guiCmdPush(GuiOpCode.OP_DRAW_IMG as u32);
    guiCmdPush(2);
    guiCmdPush(26);
    guiCmdPush(72);
    guiCmdPush(56);
    guiCmdPush(25);

    const inputX: u32 = 35;
    const inputW: u32 = 370;
    const titleY: u32 = 405;
    const phoneY: u32 = titleY + 35;
    const codeY: u32 = phoneY + 46 + 20;

    const titlePtr = guiStrWriteAsciiUtf8("Log in & Sign in");
    guiSetTextStyle(18, 700, GuiFontFamily.UbuntuBold as u32, GuiTextAlign.Left as u32, GuiTextBaseline.Top as u32);
    guiCmdPush(GuiOpCode.OP_DRAW_TEXT as u32);
    guiCmdPush(titlePtr);
    guiCmdPush(inputX);
    guiCmdPush(titleY);
    guiCmdPush(colorWhite);

    if (guiPhoneError.length > 0) {
        guiDrawRoundedRect(inputX, phoneY, inputW, 46, 10, colorErr);
        guiDrawRoundedRect(inputX + 1, phoneY + 1, inputW - 2, 44, 9, colorInput);
    } else {
        guiDrawRoundedRect(inputX, phoneY, inputW, 46, 10, colorInput);
    }

    const phonePlaceholderPtr = guiStrWriteAsciiUtf8("Please enter your mobile phone number");
    const phoneValuePtr = guiStrWriteAsciiUtf8(guiPhoneText);
    const phonePtr = guiPhoneText.length > 0 ? phoneValuePtr : phonePlaceholderPtr;
    guiSetTextStyle(12, 400, GuiFontFamily.UbuntuRegular as u32, GuiTextAlign.Left as u32, GuiTextBaseline.Middle as u32);
    guiSave();
    guiClipRect(inputX + 15, phoneY, inputW - 15 - 105, 46);
    guiCmdPush(GuiOpCode.OP_DRAW_TEXT as u32);
    guiCmdPush(phonePtr);
    guiCmdPush(inputX + 15);
    guiCmdPush(phoneY + 23);
    guiCmdPush(guiPhoneText.length > 0 ? colorText : colorHint);
    guiRestore();

    if (guiFocus == 1 && guiBlinkOn()) {
        guiDrawTextCaret(inputX + 15, phoneY + 23, phoneValuePtr, colorWhite, 1, 22);
    }

    let sendLeftSec: u32 = 0;
    if (guiSendCooldownUntilMs > guiNowMs) {
        sendLeftSec = ((guiSendCooldownUntilMs - guiNowMs + 999) / 1000) as u32;
    }

    const isSending = (guiFlags & GUI_FLAG_SENDING) != 0;
    const sendDisabled = (guiFlags & GUI_FLAG_SEND_DISABLED) != 0;
    const sendText = isSending ? "Sending..." : (sendLeftSec > 0 ? (sendLeftSec.toString() + "s") : "Send code");
    const sendPtr = guiStrWriteAsciiUtf8(sendText);
    const sendBtnX: u32 = inputX + inputW - 4 - 91;
    const sendBtnY: u32 = phoneY + 4;

    guiSetGlobalAlpha(sendDisabled ? alphaDim : alphaFull);
    guiDrawLinearGradientRect(sendBtnX, sendBtnY, 91, 39, 10, 0xFFA9829D, 0xFF000000);

    guiSetTextStyle(12, 700, GuiFontFamily.UbuntuBold as u32, GuiTextAlign.Center as u32, GuiTextBaseline.Middle as u32);
    guiCmdPush(GuiOpCode.OP_DRAW_TEXT as u32);
    guiCmdPush(sendPtr);
    guiCmdPush(sendBtnX + 45);
    guiCmdPush(sendBtnY + 20);
    guiCmdPush(0xFFFFE1F6);
    guiSetGlobalAlpha(alphaFull);

    if (guiLoginError.length > 0) {
        guiDrawRoundedRect(inputX, codeY, inputW, 47, 10, colorErr);
        guiDrawRoundedRect(inputX + 1, codeY + 1, inputW - 2, 45, 9, colorInput);
    } else {
        guiDrawRoundedRect(inputX, codeY, inputW, 47, 10, colorInput);
    }

    const codeEnabled = (guiFlags & GUI_FLAG_CODE_SENT) != 0;
    guiSetGlobalAlpha(codeEnabled ? alphaFull : alphaDim);

    const codePlaceholderPtr = guiStrWriteAsciiUtf8("Please enter the verification code");
    const codeValuePtr = guiStrWriteAsciiUtf8(guiCodeText);
    const codePtr = guiCodeText.length > 0 ? codeValuePtr : codePlaceholderPtr;
    guiSetTextStyle(12, 400, GuiFontFamily.UbuntuRegular as u32, GuiTextAlign.Left as u32, GuiTextBaseline.Middle as u32);
    guiSave();
    guiClipRect(inputX + 15, codeY, inputW - 15 - 105, 47);
    guiCmdPush(GuiOpCode.OP_DRAW_TEXT as u32);
    guiCmdPush(codePtr);
    guiCmdPush(inputX + 15);
    guiCmdPush(codeY + 24);
    guiCmdPush(guiCodeText.length > 0 ? colorText : colorHint);
    guiRestore();

    if (codeEnabled && guiFocus == 2 && guiBlinkOn()) {
        guiDrawTextCaret(inputX + 15, codeY + 24, codeValuePtr, colorWhite, 1, 22);
    }
    guiSetGlobalAlpha(alphaFull);

    const isLogging = (guiFlags & GUI_FLAG_LOGGING) != 0;
    const loginDisabled = (guiFlags & GUI_FLAG_LOGIN_DISABLED) != 0;
    const loginText = isLogging ? "Loading..." : "Start";
    const loginPtr = guiStrWriteAsciiUtf8(loginText);
    const loginBtnX: u32 = inputX + inputW - 4 - 91;
    const loginBtnY: u32 = codeY + 4;

    guiSetGlobalAlpha(loginDisabled ? alphaDim : alphaFull);
    guiDrawLinearGradientRect(loginBtnX, loginBtnY, 91, 39, 10, 0xFFF96DCD, 0x00F96D6D);

    guiSetTextStyle(14, 700, GuiFontFamily.UbuntuBold as u32, GuiTextAlign.Center as u32, GuiTextBaseline.Middle as u32);
    guiCmdPush(GuiOpCode.OP_DRAW_TEXT as u32);
    guiCmdPush(loginPtr);
    guiCmdPush(loginBtnX + 45);
    guiCmdPush(loginBtnY + 20);
    guiCmdPush(colorWhite);
    guiSetGlobalAlpha(alphaFull);

    const dividerY: u32 = codeY + 47 + 85;
    guiCmdPush(GuiOpCode.OP_DRAW_RECT as u32);
    guiCmdPush(inputX);
    guiCmdPush(dividerY);
    guiCmdPush(inputW);
    guiCmdPush(1);
    guiCmdPush(colorDivider);

    const socialY0: u32 = dividerY + 50;
    const socialDisabled = (guiFlags & (GUI_FLAG_LOGGING | GUI_FLAG_SOCIAL_LOGGING)) != 0;
    guiSetGlobalAlpha(socialDisabled ? alphaDim : alphaFull);
    guiSave();
    guiSetShadow(0x1A000000, 3, 0, 1);
    guiDrawRoundedRect(inputX, socialY0, inputW, 44, 10, 0x1AFFFFFF);
    guiRestore();
    const gTextPtr = guiStrWriteAsciiUtf8("Continue with Google");
    guiSetTextStyle(14, 500, GuiFontFamily.Roboto as u32, GuiTextAlign.Left as u32, GuiTextBaseline.Middle as u32);
    guiDrawIconTextCentered(inputX, socialY0, inputW, 44, 3, 22, 22, 12, gTextPtr, colorWhite);

    const socialY1: u32 = socialY0 + 44 + 15;
    guiSave();
    guiSetShadow(0x1A000000, 3, 0, 1);
    guiDrawRoundedRect(inputX, socialY1, inputW, 44, 10, 0x1AFFFFFF);
    guiRestore();
    const tTextPtr = guiStrWriteAsciiUtf8("Continue with Twitter");
    guiSetTextStyle(14, 400, GuiFontFamily.Helvetica as u32, GuiTextAlign.Left as u32, GuiTextBaseline.Middle as u32);
    guiDrawIconTextCentered(inputX, socialY1, inputW, 44, 4, 28, 28, 12, tTextPtr, colorWhite);
    guiSetGlobalAlpha(alphaFull);

    if (guiPhoneError.length > 0) {
        const errPtr0 = guiStrWriteAsciiUtf8(guiPhoneError);
        guiSetTextStyle(12, 400, GuiFontFamily.UbuntuRegular as u32, GuiTextAlign.Left as u32, GuiTextBaseline.Top as u32);
        guiCmdPush(GuiOpCode.OP_DRAW_TEXT as u32);
        guiCmdPush(errPtr0);
        guiCmdPush(inputX);
        guiCmdPush(codeY + 80);
        guiCmdPush(colorErr);
    }

    if (guiLoginError.length > 0) {
        const errPtr1 = guiStrWriteAsciiUtf8(guiLoginError);
        guiSetTextStyle(12, 400, GuiFontFamily.UbuntuRegular as u32, GuiTextAlign.Left as u32, GuiTextBaseline.Top as u32);
        guiCmdPush(GuiOpCode.OP_DRAW_TEXT as u32);
        guiCmdPush(errPtr1);
        guiCmdPush(inputX);
        guiCmdPush(codeY + 100);
        guiCmdPush(colorErr);
    }

    const privacyPtr = guiStrWriteAsciiUtf8("By logging in, you agree to Aidoll's privacy policy.");
    guiSetTextStyle(14, 500, GuiFontFamily.System as u32, GuiTextAlign.Center as u32, GuiTextBaseline.Top as u32);
    guiCmdPush(GuiOpCode.OP_DRAW_TEXT as u32);
    guiCmdPush(privacyPtr);
    guiCmdPush(220);
    guiCmdPush(906);
    guiCmdPush(0xFF808080);

    guiCmdPush(GuiOpCode.OP_END_FRAME as u32);
}
