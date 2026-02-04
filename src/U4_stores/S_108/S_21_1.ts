// U4_stores/S_108/S_21_1.ts
/**
 * 领域层Store: 播放序列状态 (Playback Sequence)
 */
import { defineStore } from 'pinia';
import { ref, computed } from 'vue';
import type { GameState } from '@/U9_domain/D3_game_types';

export const usePlaybackSequenceStore = defineStore('S_21_1_PlaybackSequence', () => {
  // State
  const phase = ref<GameState['phase']>('LOADING');
  const playback = ref<GameState['playback']>({
    stageIndex: 0,
    itemIndex: 0,
    musicCurrentTime_ms: 0,
  });
  const resources = ref<GameState['resources']>({
    beatmap: null,
    sequence: [],
  });

  // Getters
  const isCompleted = computed(() => phase.value === 'COMPLETED');
  const totalItems = computed(() => resources.value.sequence.length);

  return { phase, playback, resources, isCompleted, totalItems };
});