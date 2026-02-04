// U4_stores/S_108/S_21_6.ts
/**
 * 领域层Store: 动态视觉特效状态 (Dynamic VFX State)
 */
import { defineStore } from 'pinia';
import { ref, computed } from 'vue';
import type { GameState } from '@/U9_domain/D3_game_types';

export const useDynamicVFXStore = defineStore('S_21_6_DynamicVFX', () => {
  // State
  const vfx = ref<GameState['vfx']>({
    breathScale: 1,
    vibrationOffsetX: 0,
    vibrationOffsetY: 0,
  });

  // Getters
  const transformStyle = computed(() => {
    const scale = `scale(${vfx.value.breathScale})`;
    const translate = `translate(${vfx.value.vibrationOffsetX}px, ${vfx.value.vibrationOffsetY}px)`;
    return `${translate} ${scale}`;
  });

  // Actions
  function updateVFX(newVfxState: Partial<GameState['vfx']>) {
    // This action is driven by an external high-frequency loop (e.g., requestAnimationFrame)
    Object.assign(vfx.value, newVfxState);
  }

  return { vfx, transformStyle, updateVFX };
});