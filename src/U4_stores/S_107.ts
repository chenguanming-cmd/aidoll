// U4_store/S_107.ts
import { defineStore } from 'pinia';
import { computed } from 'vue'; // <-- 1. Import 'computed' from Vue

import { useS20_6Store } from './S_107/S_20_6';
import { useS20_1Store } from './S_107/S_20_1';
import { useS20_2Store } from './S_107/S_20_2';
import { useS20_3Store } from './S_107/S_20_3';
import { useS20_4Store } from './S_107/S_20_4';
import { useS20_5Store } from './S_107/S_20_5';

/**
 * S_107 聚合 Store
 * 为 UI 层提供统一的数据访问和操作入口，隔离底层多个 Store 的复杂性。
 * 组件（如 P_20_C_1_control.ts）应主要与此 Store 交互。
 */
export const useS107Store = defineStore('S_107', () => {
  // Instantiate all domain-level stores
  const statusStore = useS20_6Store();
  const resourceStore = useS20_1Store();
  const featureStore = useS20_2Store();
  const motionStore = useS20_3Store();
  const vfxStore = useS20_4Store();
  const renderStore = useS20_5Store();

  // --- 2. Redefine getters as computed properties ---
  // This makes them behave like reactive state, which is the correct Pinia pattern.

  // Status
  const status = computed(() => statusStore.status);
  const statusMessage = computed(() => statusStore.currentStatusMessage);
  const isProcessing = computed(() => statusStore.isProcessing);
  const isFinished = computed(() => statusStore.isFinished);
  const hasError = computed(() => statusStore.hasError);
  const error = computed(() => statusStore.error);

  // Resources
  const hasResources = computed(() => resourceStore.hasResources);
  const music = computed(() => resourceStore.music);
  const allImages = computed(() => resourceStore.images);

  // Timeline & Features
  const timeline = computed(() => featureStore.timeline);
  const duration = computed(() => featureStore.duration);
  
  // VFX
  const appliedVfx = computed(() => vfxStore.appliedVfx);

  // Output
  const renderOutput = computed(() => renderStore.output);
  const videoUrl = computed(() => renderStore.videoUrl);

  // --- Aggregated Actions ---
  // Actions are regular functions, so they remain the same.
  function resetAllStores() {
    statusStore.reset();
    resourceStore.clearResources();
    featureStore.clearTimeline();
    motionStore.clearMotionTimeline();
    vfxStore.clearVfxConfiguration();
    renderStore.clearRenderOutput();
  }

  // --- 3. Return the computed properties and actions ---
  return {
    status,
    statusMessage,
    isProcessing,
    isFinished,
    hasError,
    error,
    hasResources,
    music,
    allImages,
    timeline,
    duration,
    appliedVfx,
    renderOutput,
    videoUrl,
    resetAllStores,
  };
});