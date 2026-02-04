<template>
  <div class="p21-ring-layer" :class="{ active }">
    <div class="breath-rect" :style="rectVars"></div>
  </div>
</template>
<script lang="ts" setup>
import { ref, onMounted, onUnmounted, computed } from 'vue';
import { eventBus } from '@/U7_utils/eventBus';
const active = ref(false);
let timer: number | null = null;
const durationMs = ref(600);
const intensityPx = ref(180);
const cycles = ref(3);
const rectVars = computed(() => ({
  '--dur': `${Math.max(200, durationMs.value)}ms`,
  '--intensity': `${Math.max(60, intensityPx.value)}px`,
  '--iter': `${Math.max(1, cycles.value)}`
}));
function showOnce(opts?: { durationMs?: number; basePx?: number; cycles?: number }) {
  if (timer) { window.clearTimeout(timer); timer = null; }
  durationMs.value = Math.max(200, opts?.durationMs ?? 600);
  intensityPx.value = Math.max(60, opts?.basePx ?? 180);
  cycles.value = Math.max(1, opts?.cycles ?? 3);
  active.value = false;
  void document.body.offsetHeight;
  active.value = true;
  const total = durationMs.value * cycles.value + 400;
  timer = window.setTimeout(() => {
    active.value = false;
    timer = null;
  }, total);
}
const onPulse = (payload?: { durationMs?: number; basePx?: number; cycles?: number }) => showOnce(payload);
onMounted(() => { eventBus.on('pinkRingPulse', onPulse); });
onUnmounted(() => {
  eventBus.off('pinkRingPulse', onPulse);
  if (timer) window.clearTimeout(timer);
});
</script>
<style scoped>
.p21-ring-layer {
  position: absolute;
  inset: 0;
  z-index: 5;
  display: center;
  place-items: center;
  opacity: 0;
  transition: opacity 1000ms ease;
  pointer-events: none;  top:-60px;  left:0px;
}
.p21-ring-layer.active { opacity: 1; }
.breath-rect {
  width: 440px;
  height: 850px;
  border-radius: 30px;  border: 130px solid rgba(110, 0, 74, 1);
  box-shadow:
    0 0 calc(var(--intensity) * 1) rgba(110, 0, 74, 1),
    0 0 calc(var(--intensity) * 0.5) rgba(110, 0, 74, 0.5),
    inset 0 0 calc(var(--intensity) * 1) rgba(110, 0, 74, 1);
  animation: p21-rect-breath var(--dur) ease-in-out infinite;
  will-change: transform, filter, opacity;
}
@keyframes p21-rect-breath {
  0%   { transform: scale(0.9); opacity: 0.9; filter: blur(20px); }
  35%  { transform: scale(1.02); opacity: 1;   filter: blur(80px); }
  50%  { transform: scale(1.03); opacity: 1;   filter: blur(20px); }
  65%  { transform: scale(1.02); opacity: 1;   filter: blur(80px); }
  100% { transform: scale(0.9); opacity: 0.9; filter: blur(20px); }
}
</style>