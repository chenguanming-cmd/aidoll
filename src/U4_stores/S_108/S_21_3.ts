// U4_stores/S_108/S_21_3.ts
/**
 * 领域层Store: 遮罩小游戏状态 (Mask Minigame)
 */
import { defineStore } from 'pinia';
import { ref, computed } from 'vue';
import type { GameState } from '@/U9_domain/D3_game_types';
import { config } from '@/U8_config';

export const useMaskMinigameStore = defineStore('S_21_3_MaskMinigame', () => {
  // State
  const mask = ref<GameState['mask']>(null);

  // Getters
  const progress = computed(() => {
    if (!mask.value) return 0;
    // NOTE: This is a simplified progress calculation
    const target = config.SPOTS_TO_REVEAL || 5; 
    return Math.min(mask.value.clearedCount / target, 1);
  });

  return { mask, progress };
});