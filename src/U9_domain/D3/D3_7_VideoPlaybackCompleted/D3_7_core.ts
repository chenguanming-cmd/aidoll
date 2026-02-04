// U9_domain/D3/D3_7_VideoPlaybackCompleted/D3_7_core.ts
import type { GameState } from '../../D3_game_types';
import type { IEventHandler } from '../../D3_IEventHandler';

export class D3_7_core implements IEventHandler {
  handle(currentState: GameState): GameState {
    const nextItemIndex = currentState.playback.itemIndex + 1;
    const newPlaybackState = { ...currentState.playback, itemIndex: nextItemIndex };
    return { ...currentState, playback: newPlaybackState, phase: 'TRANSITION_TO_NEXT' };
  }
}