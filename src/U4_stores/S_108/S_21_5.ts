// U4_stores/S_108/S_21_5.ts
/**
 * 领域层Store: 玩家表现数据 (Player Performance & Score)
 */
import { defineStore } from 'pinia';
import { ref } from 'vue';
import type { GameState } from '@/U9_domain/D3_game_types';

export const usePlayerPerformanceStore = defineStore('S_21_5_PlayerPerformance', () => {
  // State
  const performance = ref<GameState['performance']>({
    score: 0, combo: 0, maxCombo: 0, lastJudgement: null,
    judgementCounts: { Perfect: 0, Good: 0, Miss: 0 },
  });

  return { performance };
});