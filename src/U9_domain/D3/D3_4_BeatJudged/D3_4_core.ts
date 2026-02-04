// U9_domain/D3/D3_4_BeatJudged/D3_4_core.ts
import type { GameState, JudgementResult, Beat, BeatJudgedPayload } from '../../D3_game_types';
import type { IEventHandler } from '../../D3_IEventHandler';

export class D3_4_core implements IEventHandler<BeatJudgedPayload> {
  handle(currentState: GameState, payload: BeatJudgedPayload): GameState {
    const { beatmap } = currentState.resources;
    const musicCurrentTime_ms = payload?.inputTime_ms ?? currentState.playback.musicCurrentTime_ms;

    if (!beatmap || !payload) return currentState;
    
    // NOTE: This is a simplified stand-in for a proper beat matching algorithm
    const nearestBeat = beatmap.hits.reduce((prev, curr) => 
        Math.abs(curr.time_ms - musicCurrentTime_ms) < Math.abs(prev.time_ms - musicCurrentTime_ms) ? curr : prev
    );

    const timeDiff = Math.abs(musicCurrentTime_ms - nearestBeat.time_ms);
    let judgement: JudgementResult = 'Miss';

    // Timings should come from config
    if (timeDiff <= 45) judgement = 'Perfect';
    else if (timeDiff <= 90) judgement = 'Good';

    const newPerformance = { ...currentState.performance };
    newPerformance.lastJudgement = judgement;
    newPerformance.judgementCounts[judgement]++;
    newPerformance.combo = judgement === 'Miss' ? 0 : newPerformance.combo + 1;
    newPerformance.maxCombo = Math.max(newPerformance.maxCombo, newPerformance.combo);
    // Add scoring logic here
    
    return { ...currentState, performance: newPerformance };
  }
}