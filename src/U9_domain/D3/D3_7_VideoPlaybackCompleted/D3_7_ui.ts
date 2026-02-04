// U9_domain/D3/D3_7_VideoPlaybackCompleted/D3_7_ui.ts
import type { GameState, ViewState } from '../../D3_game_types';

export function D3_7_ui(state: GameState): ViewState {
    return {
        phase: state.phase, // The UI layer will trigger the end-of-video transition
    };
}