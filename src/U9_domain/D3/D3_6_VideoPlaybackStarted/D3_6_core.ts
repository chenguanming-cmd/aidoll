// U9_domain/D3/D3_6_VideoPlaybackStarted/D3_6_core.ts
import type { GameState } from '../../D3_game_types';
import type { IEventHandler } from '../../D3_IEventHandler';

export class D3_6_core implements IEventHandler {
  handle(currentState: GameState): GameState {
    return { ...currentState, phase: 'VIDEO_STAGE' };
  }
}