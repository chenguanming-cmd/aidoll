// U4_stores/S_108/S_21_4.ts
/**
 * 领域层Store: 音乐节拍时间轴 (Rhythm Timeline & HUD)
 */
import { defineStore } from 'pinia';
import { ref, computed } from 'vue';
import type { Beat } from '@/U9_domain/D3_game_types';
import { usePlaybackSequenceStore } from './S_21_1';
import { config } from '@/U8_config';

export const useRhythmTimelineStore = defineStore('S_21_4_RhythmTimeline', () => {
  const playbackStore = usePlaybackSequenceStore();

  // Getters
  const beatmap = computed(() => playbackStore.resources.beatmap);
  const currentTime = computed(() => playbackStore.playback.musicCurrentTime_ms);

  const upcomingBeats = computed((): Beat[] => {
    // **THE FIX:** Add a more robust check to ensure `beatmap.value.hits` is a valid array.
    if (!beatmap.value || !Array.isArray(beatmap.value.hits)) {
      return []; // If beatmap or its hits array isn't ready, return an empty array.
    }
    
    const now = currentTime.value;
    const windowEnd = now + (config.HUD_WINDOW_MS || 6000);
    return beatmap.value.hits.filter(hit => hit.time_ms >= now && hit.time_ms <= windowEnd);
  });

  // Actions
  function setMusicTime(time_ms: number) {
    playbackStore.playback.musicCurrentTime_ms = time_ms;
  }

  return { currentTime, upcomingBeats, setMusicTime };
});