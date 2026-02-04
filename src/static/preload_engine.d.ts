declare namespace __AdaptedExports {
  /** Exported memory */
  export const memory: WebAssembly.Memory;
  // Exported runtime interface
  export function __new(size: number, id: number): number;
  export function __pin(ptr: number): number;
  export function __unpin(ptr: number): void;
  export function __collect(): void;
  export const __rtti_base: number;
  /**
   * U9_domain/DC/wasm/assembly/index/getStringId
   * @returns `u32`
   */
  export function getStringId(): number;
  /**
   * U9_domain/DC/wasm/assembly/index/init
   */
  export function init(): void;
  /**
   * U9_domain/DC/wasm/assembly/index/registerPack
   * @param id `~lib/string/String`
   * @param trigger `~lib/string/String`
   */
  export function registerPack(id: string, trigger: string): void;
  /**
   * U9_domain/DC/wasm/assembly/index/dispatch
   * @param trigger `~lib/string/String`
   */
  export function dispatch(trigger: string): void;
  /**
   * U9_domain/DC/wasm/assembly/index/getCommandCount
   * @returns `i32`
   */
  export function getCommandCount(): number;
  /**
   * U9_domain/DC/wasm/assembly/index/getCommandField
   * @param index `i32`
   * @param field `i32`
   * @returns `i32`
   */
  export function getCommandField(index: number, field: number): number;
  /**
   * U9_domain/DC/wasm/assembly/index/getCommandString
   * @param index `i32`
   * @returns `~lib/string/String`
   */
  export function getCommandString(index: number): string;
  /**
   * U9_domain/DC/wasm/assembly/index/setContextJson
   * @param json `~lib/string/String`
   */
  export function setContextJson(json: string): void;
  /**
   * U9_domain/DC/wasm/assembly/index/clearCommands
   */
  export function clearCommands(): void;
  /**
   * U9_domain/DC/wasm/assembly/index/registerRoute
   * @param id `~lib/string/String`
   * @param targetScriptId `~lib/string/String`
   * @param packId `~lib/string/String`
   */
  export function registerRoute(id: string, targetScriptId: string, packId: string): void;
  /**
   * U9_domain/DC/wasm/assembly/index/dispatchBranch
   * @param choiceCode `~lib/string/String`
   * @param nodePtr `u32`
   */
  export function dispatchBranch(choiceCode: string, nodePtr: number): void;
  /**
   * U9_domain/DC/wasm/assembly/index/getCommandsJson
   * @returns `~lib/string/String`
   */
  export function getCommandsJson(): string;
  /**
   * U9_domain/DC/wasm/assembly/index/story_get_input_ptr
   * @returns `usize`
   */
  export function story_get_input_ptr(): number;
  /**
   * U9_domain/DC/wasm/assembly/index/story_get_output_ptr
   * @returns `usize`
   */
  export function story_get_output_ptr(): number;
  /**
   * U9_domain/DC/wasm/assembly/index/story_handle_choice
   */
  export function story_handle_choice(): void;
  /**
   * U9_domain/DC/wasm/assembly/index/story_handle_confirm_cost
   */
  export function story_handle_confirm_cost(): void;
  /**
   * U9_domain/DC/wasm/assembly/index/story_handle_chapter_select
   */
  export function story_handle_chapter_select(): void;
  /**
   * U9_domain/DC/wasm/assembly/index/story_set_player_attr
   * @param val `i32`
   */
  export function story_set_player_attr(val: number): void;
  /**
   * U9_domain/DC/wasm/assembly/index/story_get_player_attr
   * @returns `i32`
   */
  export function story_get_player_attr(): number;
  /**
   * U9_domain/DC/wasm/assembly/index/story_set_player_gold
   * @param val `i32`
   */
  export function story_set_player_gold(val: number): void;
  /**
   * U9_domain/DC/wasm/assembly/index/story_get_player_gold
   * @returns `i32`
   */
  export function story_get_player_gold(): number;
  /**
   * U9_domain/DC/wasm/assembly/index/story_get_fsm_state
   * @returns `i32`
   */
  export function story_get_fsm_state(): number;
  /**
   * U9_domain/DC/wasm/assembly/index/story_set_fsm_state
   * @param state `i32`
   */
  export function story_set_fsm_state(state: number): void;
  /**
   * U9_domain/DC/wasm/assembly/index/story_transition_to_branching
   */
  export function story_transition_to_branching(): void;
  /**
   * U9_domain/DC/wasm/assembly/index/story_transition_to_wait_pay
   */
  export function story_transition_to_wait_pay(): void;
  /**
   * U9_domain/DC/wasm/assembly/index/story_clear_buffers
   */
  export function story_clear_buffers(): void;
  /**
   * U9_domain/DC/wasm/assembly/index/interact_get_input_ptr
   * @returns `usize`
   */
  export function interact_get_input_ptr(): number;
  /**
   * U9_domain/DC/wasm/assembly/index/interact_get_output_ptr
   * @returns `usize`
   */
  export function interact_get_output_ptr(): number;
  /**
   * U9_domain/DC/wasm/assembly/index/interact_handle_touch
   */
  export function interact_handle_touch(): void;
  /**
   * U9_domain/DC/wasm/assembly/index/interact_get_affection
   * @returns `i32`
   */
  export function interact_get_affection(): number;
  /**
   * U9_domain/DC/wasm/assembly/index/interact_set_affection
   * @param val `i32`
   */
  export function interact_set_affection(val: number): void;
  /**
   * U9_domain/DC/wasm/assembly/index/interact_get_fsm_state
   * @returns `i32`
   */
  export function interact_get_fsm_state(): number;
  /**
   * U9_domain/DC/wasm/assembly/index/interact_clear_buffers
   */
  export function interact_clear_buffers(): void;
  /**
   * U9_domain/DC/wasm/assembly/index/chat_get_input_ptr
   * @returns `usize`
   */
  export function chat_get_input_ptr(): number;
  /**
   * U9_domain/DC/wasm/assembly/index/chat_get_output_ptr
   * @returns `usize`
   */
  export function chat_get_output_ptr(): number;
  /**
   * U9_domain/DC/wasm/assembly/index/chat_get_fsm_state
   * @returns `i32`
   */
  export function chat_get_fsm_state(): number;
  /**
   * U9_domain/DC/wasm/assembly/index/chat_handle_select_char
   */
  export function chat_handle_select_char(): void;
  /**
   * U9_domain/DC/wasm/assembly/index/chat_handle_send
   */
  export function chat_handle_send(): void;
  /**
   * U9_domain/DC/wasm/assembly/index/chat_handle_send_with_reply
   */
  export function chat_handle_send_with_reply(): void;
  /**
   * U9_domain/DC/wasm/assembly/index/chat_handle_stream_step
   */
  export function chat_handle_stream_step(): void;
  /**
   * U9_domain/DC/wasm/assembly/index/chat_clear_buffers
   */
  export function chat_clear_buffers(): void;
  /**
   * U9_domain/DC/wasm/assembly/index/levelup_sim_get_input_ptr
   * @returns `usize`
   */
  export function levelup_sim_get_input_ptr(): number;
  /**
   * U9_domain/DC/wasm/assembly/index/levelup_sim_get_output_ptr
   * @returns `usize`
   */
  export function levelup_sim_get_output_ptr(): number;
  /**
   * U9_domain/DC/wasm/assembly/index/levelup_commit_get_input_ptr
   * @returns `usize`
   */
  export function levelup_commit_get_input_ptr(): number;
  /**
   * U9_domain/DC/wasm/assembly/index/levelup_commit_get_output_ptr
   * @returns `usize`
   */
  export function levelup_commit_get_output_ptr(): number;
  /**
   * U9_domain/DC/wasm/assembly/index/levelup_get_fsm_state
   * @returns `i32`
   */
  export function levelup_get_fsm_state(): number;
  /**
   * U9_domain/DC/wasm/assembly/index/levelup_set_char_state
   * @param lv `u8`
   * @param exp `i32`
   * @param attr0 `i32`
   * @param attr1 `i32`
   * @param attr2 `i32`
   */
  export function levelup_set_char_state(lv: number, exp: number, attr0: number, attr1: number, attr2: number): void;
  /**
   * U9_domain/DC/wasm/assembly/index/levelup_get_lv
   * @returns `i32`
   */
  export function levelup_get_lv(): number;
  /**
   * U9_domain/DC/wasm/assembly/index/levelup_get_exp
   * @returns `i32`
   */
  export function levelup_get_exp(): number;
  /**
   * U9_domain/DC/wasm/assembly/index/levelup_get_pow
   * @returns `u32`
   */
  export function levelup_get_pow(): number;
  /**
   * U9_domain/DC/wasm/assembly/index/levelup_get_attr
   * @param index `i32`
   * @returns `i32`
   */
  export function levelup_get_attr(index: number): number;
  /**
   * U9_domain/DC/wasm/assembly/index/levelup_handle_sim
   */
  export function levelup_handle_sim(): void;
  /**
   * U9_domain/DC/wasm/assembly/index/levelup_handle_commit
   */
  export function levelup_handle_commit(): void;
  /**
   * U9_domain/DC/wasm/assembly/index/skin_get_input_ptr
   * @returns `usize`
   */
  export function skin_get_input_ptr(): number;
  /**
   * U9_domain/DC/wasm/assembly/index/skin_get_output_ptr
   * @returns `usize`
   */
  export function skin_get_output_ptr(): number;
  /**
   * U9_domain/DC/wasm/assembly/index/skin_set_player_lv
   * @param lv `u8`
   */
  export function skin_set_player_lv(lv: number): void;
  /**
   * U9_domain/DC/wasm/assembly/index/skin_set_unlock
   * @param id `u16`
   * @param unlocked `u8`
   */
  export function skin_set_unlock(id: number, unlocked: number): void;
  /**
   * U9_domain/DC/wasm/assembly/index/skin_set_min_lv
   * @param id `u16`
   * @param minLv `u8`
   */
  export function skin_set_min_lv(id: number, minLv: number): void;
  /**
   * U9_domain/DC/wasm/assembly/index/skin_get_current_id
   * @returns `u16`
   */
  export function skin_get_current_id(): number;
  /**
   * U9_domain/DC/wasm/assembly/index/skin_handle_switch
   */
  export function skin_handle_switch(): void;
  /**
   * U9_domain/DC/wasm/assembly/index/m04_get_input_ptr
   * @returns `usize`
   */
  export function m04_get_input_ptr(): number;
  /**
   * U9_domain/DC/wasm/assembly/index/m04_get_output_ptr
   * @returns `usize`
   */
  export function m04_get_output_ptr(): number;
  /**
   * U9_domain/DC/wasm/assembly/index/m04_get_fsm_state
   * @returns `i32`
   */
  export function m04_get_fsm_state(): number;
  /**
   * U9_domain/DC/wasm/assembly/index/m04_reset
   */
  export function m04_reset(): void;
  /**
   * U9_domain/DC/wasm/assembly/index/m04_init
   */
  export function m04_init(): void;
  /**
   * U9_domain/DC/wasm/assembly/index/m04_start
   */
  export function m04_start(): void;
  /**
   * U9_domain/DC/wasm/assembly/index/m04_pause
   */
  export function m04_pause(): void;
  /**
   * U9_domain/DC/wasm/assembly/index/m04_resume
   */
  export function m04_resume(): void;
  /**
   * U9_domain/DC/wasm/assembly/index/m04_tick
   */
  export function m04_tick(): void;
  /**
   * U9_domain/DC/wasm/assembly/index/m04_input_hit
   */
  export function m04_input_hit(): void;
  /** U9_domain/DC/wasm/assembly/index/GuiOpCode */
  export enum GuiOpCode {
    /** @type `i32` */
    OP_BEGIN_FRAME,
    /** @type `i32` */
    OP_END_FRAME,
    /** @type `i32` */
    OP_SET_TRANSFORM,
    /** @type `i32` */
    OP_DRAW_IMG,
    /** @type `i32` */
    OP_DRAW_TEXT,
    /** @type `i32` */
    OP_DRAW_RECT,
    /** @type `i32` */
    OP_SET_TEXT_STYLE,
    /** @type `i32` */
    OP_DRAW_ROUNDED_RECT,
    /** @type `i32` */
    OP_DRAW_LINEAR_GRADIENT_RECT,
    /** @type `i32` */
    OP_SET_GLOBAL_ALPHA,
    /** @type `i32` */
    OP_SAVE,
    /** @type `i32` */
    OP_RESTORE,
    /** @type `i32` */
    OP_CLIP_RECT,
    /** @type `i32` */
    OP_DRAW_ICON_TEXT_CENTERED,
    /** @type `i32` */
    OP_DRAW_TEXT_CARET,
    /** @type `i32` */
    OP_SET_SHADOW,
  }
  /**
   * U9_domain/DC/wasm/assembly/index/gui_protocol_init
   */
  export function gui_protocol_init(): void;
  /**
   * U9_domain/DC/wasm/assembly/index/gui_set_now_ms
   * @param nowMs `u32`
   */
  export function gui_set_now_ms(nowMs: number): void;
  /**
   * U9_domain/DC/wasm/assembly/index/gui_set_phone_text
   * @param text `~lib/string/String`
   */
  export function gui_set_phone_text(text: string): void;
  /**
   * U9_domain/DC/wasm/assembly/index/gui_set_code_text
   * @param text `~lib/string/String`
   */
  export function gui_set_code_text(text: string): void;
  /**
   * U9_domain/DC/wasm/assembly/index/gui_set_phone_error
   * @param text `~lib/string/String`
   */
  export function gui_set_phone_error(text: string): void;
  /**
   * U9_domain/DC/wasm/assembly/index/gui_set_login_error
   * @param text `~lib/string/String`
   */
  export function gui_set_login_error(text: string): void;
  /**
   * U9_domain/DC/wasm/assembly/index/gui_set_flags
   * @param flags `u32`
   */
  export function gui_set_flags(flags: number): void;
  /**
   * U9_domain/DC/wasm/assembly/index/gui_set_send_cooldown_until_ms
   * @param untilMs `u32`
   */
  export function gui_set_send_cooldown_until_ms(untilMs: number): void;
  /**
   * U9_domain/DC/wasm/assembly/index/gui_consume_action
   * @returns `i32`
   */
  export function gui_consume_action(): number;
  /**
   * U9_domain/DC/wasm/assembly/index/gui_get_layout_ptr
   * @returns `usize`
   */
  export function gui_get_layout_ptr(): number;
  /**
   * U9_domain/DC/wasm/assembly/index/gui_get_cmd_buffer_ptr
   * @returns `usize`
   */
  export function gui_get_cmd_buffer_ptr(): number;
  /**
   * U9_domain/DC/wasm/assembly/index/gui_get_str_pool_ptr
   * @returns `usize`
   */
  export function gui_get_str_pool_ptr(): number;
  /**
   * U9_domain/DC/wasm/assembly/index/gui_get_asset_registry_ptr
   * @returns `usize`
   */
  export function gui_get_asset_registry_ptr(): number;
  /**
   * U9_domain/DC/wasm/assembly/index/gui_emit_test_commands
   */
  export function gui_emit_test_commands(): void;
  /**
   * U9_domain/DC/wasm/assembly/index/gui_pointer_down
   * @param x `i32`
   * @param y `i32`
   * @param pointerId `i32`
   */
  export function gui_pointer_down(x: number, y: number, pointerId: number): void;
  /**
   * U9_domain/DC/wasm/assembly/index/gui_emit_login_frame
   */
  export function gui_emit_login_frame(): void;
}
/** Instantiates the compiled WebAssembly module with the given imports. */
export declare function instantiate(module: WebAssembly.Module, imports: {
  env: unknown,
}): Promise<typeof __AdaptedExports>;
