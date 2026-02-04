// U9_domain/D3/D3_2_ItemPlaybackStarted/D3_2_core.ts
import type { GameState, MaskState, MaskStyle } from '../../D3_game_types';
import type { IEventHandler } from '../../D3_IEventHandler';

export class D3_2_core implements IEventHandler {
  handle(currentState: GameState): GameState {
    if (currentState.playback.itemIndex >= currentState.resources.sequence.length) {
      return { ...currentState, phase: 'COMPLETED' };
    }

    const stylePool: MaskStyle[] = ['spotlight', 'crosshatch', 'stripes'];
    const style = stylePool[Math.floor(Math.random() * stylePool.length)];

    const newMaskState: MaskState = {
      style,
      spots: [],
      crosses: [],
      activeCrossIndices: [],
      stripes: [],
      activeStripeIndices: [],
      clicksSinceLastAdvance: 0,
      clearedCount: 0,
    };

    return {
      ...currentState,
      phase: 'IMAGE_STAGE',
      mask: newMaskState,
      playback: {
        ...currentState.playback,
        musicCurrentTime_ms: 0,
      },
      performance: {
        ...currentState.performance,
        combo: 0,
        lastJudgement: null,
      },
    };
  }
}
