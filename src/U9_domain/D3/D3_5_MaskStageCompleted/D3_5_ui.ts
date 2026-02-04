// U9_domain/D3/D3_5_MaskStageCompleted/D3_5_ui.ts
import type { GameState, ViewState } from '../../D3_game_types';

export function D3_5_ui(state: GameState): ViewState {
    return {
        phase: state.phase, // The UI layer will see this and trigger its transition animations
    };
}