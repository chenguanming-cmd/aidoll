// U9_domain/D3/D3_2_ItemPlaybackStarted/D3_2_ui.ts
import type { GameState, ViewState } from '../../D3_game_types';

export function D3_2_ui(state: GameState): ViewState {
    const currentItem = state.resources.sequence[state.playback.itemIndex];
    return {
        phase: state.phase,
        imagePath: currentItem.imagePath,
        maskState: state.mask ?? undefined,
    };
}