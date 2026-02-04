<template>
  <div class="mask-container" :class="[{ revealed: isRevealed }, { 'pulse-once': pulsing }]">
    <svg width="100%" height="100%" viewBox="0 0 440 956" preserveAspectRatio="none">
      <defs>
        <filter id="feather" filterUnits="userSpaceOnUse">
          <feGaussianBlur in="SourceGraphic" stdDeviation="30" />
        </filter>
        <mask id="spotlight-mask" maskUnits="userSpaceOnUse" maskContentUnits="userSpaceOnUse">
          <rect x="0" y="0" width="440" height="956" fill="white" />
          <circle
            v-for="spot in spots"
            :key="spot.id"
            :cx="spot.cx"
            :cy="spot.cy"
            :r="spot.r"
            fill="black"
            filter="url(#feather)"
          />
        </mask>
      </defs>
      <rect x="0" y="0" width="440" height="956" fill="rgba(0,0,0,1)" mask="url(#spotlight-mask)" />
    </svg>
  </div>
</template>
<script lang="ts" setup>
import { ref, onMounted, onUnmounted } from 'vue';
import type { Spot } from '@/U9_domain/D3_game_types';
import { eventBus } from '@/U7_utils/eventBus';
defineProps<{ spots: Spot[]; isRevealed: boolean }>();
const pulsing = ref(false);
function doPulseOnce() {
  pulsing.value = false;
  void (document.body.offsetHeight);
  pulsing.value = true;
  setTimeout(() => { pulsing.value = false; }, 260);
}
function onMaskPulse() { doPulseOnce(); }
onMounted(() => { eventBus.on('maskPulse', onMaskPulse); });
onUnmounted(() => { eventBus.off('maskPulse', onMaskPulse); });
</script>
<style scoped>
.mask-container {
  position: absolute; inset: 0;
  z-index: 6;
  transition: opacity 0.5s ease-in-out;
  opacity: 1;
  transform-origin: 50% 50%;
}
.mask-container.revealed {
  opacity: 0;
  pointer-events: none;
}
@keyframes mask-pulse-once {
  0% { transform: scale(1); }
  45% { transform: scale(2); }
  100% { transform: scale(1); }
}
.mask-container.pulse-once {
  animation: mask-pulse-once 0.26s ease-out 1;
}
</style>
