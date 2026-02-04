// U9_domain/D3/D3_3_MaskProgressAdvanced/D3_3_ui.ts
import type { GameState, ViewState } from '../../D3_game_types';

export function D3_3_ui(state: GameState): ViewState {
    return {
        phase: state.phase,
        maskState: state.mask ?? undefined,
    };
}