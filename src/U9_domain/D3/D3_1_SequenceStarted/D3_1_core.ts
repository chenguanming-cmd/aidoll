/**
 * U9_domain/D3/D3_1_SequenceStarted/D3_1_core.ts
 * 【CORRECTED VERSION】
 * This version correctly uses the payload to load game resources.
 */
import type { GameState, SequenceStartedPayload } from '../../D3_game_types';
import type { IEventHandler } from '../../D3_IEventHandler';

export class D3_1_core implements IEventHandler<SequenceStartedPayload> {
  public handle(currentState: GameState, payload: SequenceStartedPayload): GameState {
    // 【FIX】: Directly use the beatmap and sequence from the incoming payload.
    // The payload data is passed from the UI's startGame action.
    if (!payload || !payload.beatmap || !payload.sequence) {
      console.error("[D3_1_core] Invalid payload for SequenceStarted. Cannot start game.");
      return currentState; // Return current state if payload is invalid
    }

    return {
      ...currentState,
      phase: 'IMAGE_STAGE', // Transition to the first playable stage
      resources: {
        beatmap: payload.beatmap,
        sequence: payload.sequence,
      },
      playback: {
        stageIndex: 0,
        itemIndex: 0,
        musicCurrentTime_ms: 0,
      },
      // Reset performance stats for the new game
      performance: {
        score: 0,
        combo: 0,
        maxCombo: 0,
        lastJudgement: null,
        judgementCounts: {
          Perfect: 0,
          Good: 0,
          Miss: 0,
        }
      }
    };
  }
}