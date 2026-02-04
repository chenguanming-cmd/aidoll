<template>
  <div id="P_21_E_11" class="game-element" aria-hidden="true">
    <svg :width="size" :height="size" :viewBox="`0 0 ${size} ${size}`">
      <defs>
        <linearGradient id="ringGrad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%"   stop-color="#ff007a"/>
          <stop offset="25%"  stop-color="#ff8a00"/>
          <stop offset="50%"  stop-color="#ffe600"/>
          <stop offset="75%"  stop-color="#00e0ff"/>
          <stop offset="100%" stop-color="#b400ff"/>
        </linearGradient>
        <radialGradient id="softGlow" cx="50%" cy="50%" r="50%">
          <stop offset="60%" stop-color="rgba(255,255,255,0.18)" />
          <stop offset="100%" stop-color="rgba(255,255,255,0)" />
        </radialGradient>
      </defs>
      <!-- 柔光底 -->
      <circle
        :cx="center" :cy="center" :r="radius + 3"
        fill="url(#softGlow)" opacity="0.6"
      />
      <!-- 背景灰环 -->
      <circle
        :cx="center" :cy="center" :r="radius"
        :stroke-width="stroke"
        stroke="rgba(255,255,255,0.12)"
        fill="none"
      />
      <!-- 进度彩环 -->
      <circle
        class="ring"
        :cx="center" :cy="center" :r="radius"
        :stroke-width="stroke"
        stroke-linecap="round"
        stroke="url(#ringGrad)"
        fill="none"
        :style="ringStyle"
      />
      <!-- 两个阈值刻度：3 与 5 -->
      <g opacity="0.9">
        <circle v-for="m in markers" :key="m.key"
          :cx="center + (radius) * Math.cos(m.theta)"
          :cy="center + (radius) * Math.sin(m.theta)"
          :r="2.5"
          :fill="m.color"
        />
      </g>
    </svg>
  </div>
</template>
<script lang="ts" setup>
import { computed, onMounted, onUnmounted, ref } from 'vue';
import { eventBus } from '@/U7_utils/eventBus';
const size = 118;      // 外框尺寸
const stroke = 8;      // 描边宽
const center = size / 2;
const radius = (size - stroke) / 2;
const successCount = ref(0); // 仅 Perfect/Good 计数
// 0..1
const progress = computed(() => {
  const v = successCount.value;
  return v <= 0 ? 0 : v >= 5 ? 1 : v / 5;
});
const dash = computed(() => {
  const C = 2 * Math.PI * radius;
  // 关键修正：
  // 100% 时直接用 `${C} 0`，避免浮点缝
  if (progress.value >= 1) {
    return { array: `${C} 0`, offset: `${-C * 0.25}` };
  }
  // 非满值时按比例
  const len = C * progress.value;
  return { array: `${len} ${C}`, offset: `${-C * 0.25}` };
});
const ringStyle = computed(() => ({
  strokeDasharray: dash.value.array,
  strokeDashoffset: dash.value.offset,
  transform: `rotate(-90deg)`,
  transformOrigin: `${center}px ${center}px`,
  filter: `drop-shadow(0 0 6px rgba(255,255,255,0.35))`,
}));
const markers = computed(() => {
  const angleOf = (n: number) => (-Math.PI / 2) + (n / 5) * 2 * Math.PI; // 顶部为 0
  return [
    { key: 'm3', n: 3, theta: angleOf(3), color: '#ffffff' },
    { key: 'm5', n: 5, theta: angleOf(5), color: '#ffffff' },
  ];
});
function onProgress(payload: { successCount: number }) {
  if (!payload) return;
  const n = Math.max(0, Math.min(5, Math.round(payload.successCount)));
  successCount.value = n;
}
onMounted(() => {
  onProgress({ successCount: 0 });
  eventBus.on('hitProgress', onProgress);
});
onUnmounted(() => {
  eventBus.off('hitProgress', onProgress);
});
</script>
<style scoped>
#P_21_E_11 {
  position: absolute;
  left: 283px; /* 你已调好的位置 */
  top: 750px;  /* 你已调好的位置 */
  width: 118px;
  height: 118px;
  z-index: 9;
  pointer-events: none;
}
/* 平滑一点（最后一格也会过渡到满） */
.ring {
  transition: stroke-dasharray 160ms ease-out;
}
</style>
