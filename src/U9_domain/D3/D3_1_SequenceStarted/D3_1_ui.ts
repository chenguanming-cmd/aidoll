// U9_domain/D3/D3_1_SequenceStarted/D3_1_ui.ts
import type { GameState, ViewState } from '../../D3_game_types';

export function D3_1_ui(state: GameState): ViewState {
  return {
    phase: state.phase,
    // Initially, the UI might show a loading screen or fade into the first item.
  };
}