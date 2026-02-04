// U9_domain/D3/D3_4_BeatJudged/D3_4_ui.ts
import type { GameState, PerformanceUIState } from '../../D3_game_types';

export function D3_4_ui(state: GameState): PerformanceUIState {
    return {
        score: state.performance.score,
        combo: state.performance.combo,
        lastJudgement: state.performance.lastJudgement,
    };
}