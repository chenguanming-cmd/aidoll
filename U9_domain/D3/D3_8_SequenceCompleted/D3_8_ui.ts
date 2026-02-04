// U9_domain/D3/D3_8_SequenceCompleted/D3_8_ui.ts
import type { GameState, ViewState } from '../../D3_game_types';

export function D3_8_ui(state: GameState): ViewState {
    return {
        phase: state.phase,
        // The UI layer can now display the final score from state.performance
    };
}