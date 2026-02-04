// U9_domain/D3/D3_5_MaskStageCompleted/D3_5_core.ts
import type { GameState } from '../../D3_game_types';
import type { IEventHandler } from '../../D3_IEventHandler';

export class D3_5_core implements IEventHandler {
  handle(currentState: GameState): GameState {
    // This event handler's sole responsibility is to change the phase.
    // The orchestration of the transition animation happens at a higher level (e.g., in the UI layer)
    // in response to this phase change.
    return { ...currentState, phase: 'TRANSITION_TO_VIDEO' };
  }
}