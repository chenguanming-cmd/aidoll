// U4_stores/S_108/S_21_2.ts
/**
 * 领域层Store: 当前媒体资源 (Current Media Asset)
 * 这是一个派生状态的 Store，主要提供便捷的 Getters。
 */
import { defineStore } from 'pinia';
import { computed } from 'vue';
import { usePlaybackSequenceStore } from './S_21_1';

export const useCurrentMediaAssetStore = defineStore('S_21_2_CurrentMediaAsset', () => {
  const playbackStore = usePlaybackSequenceStore();

  // Getters
  const currentItem = computed(() => {
    const sequence = playbackStore.resources.sequence;
    const index = playbackStore.playback.itemIndex;
    if (!sequence || index < 0 || index >= sequence.length) return null;
    return sequence[index];
  });

  const imagePath = computed(() => currentItem.value?.imagePath || null);
  const videoPath = computed(() => currentItem.value?.videoPath || null);

  return { currentItem, imagePath, videoPath };
});