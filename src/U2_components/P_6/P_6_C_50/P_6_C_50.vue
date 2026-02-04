<template>
  <!-- 透明全屏覆盖层，不挡交互；触发时才渲染 -->
  <div v-if="isActive" :style="containerStyle" class="p6c50" aria-hidden="true">
    <div :key="playKey" class="rain">
      <!-- 纯 CSS 动画：每个 drop 通过 CSS 变量传入随机参数 -->
      <span
        v-for="d in drops"
        :key="d.id"
        class="drop"
        :style="{
          left: d.left + 'px',
          '--sx': d.startDrift + 'px',
          '--ex': d.endDrift + 'px',
          '--r0': d.rotStart + 'deg',
          '--r1': d.rotEnd + 'deg',
          '--s': String(d.scale),
          animationDelay: d.delay + 'ms',
          animationDuration: d.duration + 'ms'
        }"
      >{{ d.emoji }}</span>
    </div>
  </div>
</template>
<script lang="ts" setup>
import { ref, watch, computed } from 'vue';
import { useControl } from './P_6_C_50_control';
import { useUI } from './P_6_C_50_inside_UI';
import type { IProps } from './P_6_C_50_inside_Obj';
const props = defineProps<IProps>();
const { containerStyle } = useUI();
// 触发控制：与 P_6_C_48 相同的“简单触发窗口”
const { isActive, playKey } = useControl(props);
// 生成一批“带点随机性”的雨点（仍然是 CSS 动画，随机只体现在起始参数）
type Drop = {
  id: number;
  emoji: string;
  left: number;       // 初始水平位置（px）
  delay: number;      // 动画延迟（ms）
  duration: number;   // 动画时长（ms）
  startDrift: number; // X起始偏移（px）
  endDrift: number;   // X结束偏移（px）
  rotStart: number;   // 起始旋转（deg）
  rotEnd: number;     // 结束旋转（deg）
  scale: number;      // 缩放
};
const drops = ref<Drop[]>([]);
// 基于容器宽度估算水平范围；这里简单取 440（与 P6 画布一致），如需自适应可改为 window.innerWidth
const BASE_WIDTH = 440;
// 生成一批雨点
function buildDrops() {
  const count = Math.max(6, Math.min(80, props.density ?? 28));
  const ems = (props.emojis && props.emojis.length) ? props.emojis : ['💖','💋'];
  const arr: Drop[] = [];
  for (let i = 0; i < count; i++) {
    // 让分布更自然一些：均匀 + 轻微随机
    const lane = (i + 0.5) / count;              // 0~1
    const jitter = (Math.random() - 0.5) * 0.06; // 细微左右抖动
    const left = Math.round((lane + jitter) * BASE_WIDTH);
    // 轻微随机延迟与时长
    const delay = Math.round(i * (props.staggerMs ?? 60) + Math.random() * 200);
    const duration = Math.round((props.dropMs ?? 1600) + Math.random() * 600);
    // 左右轻漂移与旋转
    const startDrift = (Math.random() - 0.5) * 20;  // -10 ~ 10
    const endDrift   = (Math.random() - 0.5) * 60;  // -30 ~ 30
    const rotStart   = (Math.random() - 0.5) * 30;  // -15 ~ 15
    const rotEnd     = rotStart + (Math.random() - 0.5) * 60; // 相对再转一点
    const scale      = 0.9 + Math.random() * 0.5;   // 0.9 ~ 1.4
    const emoji = ems[i % ems.length];
    arr.push({
      id: i,
      emoji,
      left,
      delay,
      duration,
      startDrift,
      endDrift,
      rotStart,
      rotEnd,
      scale,
    });
  }
  drops.value = arr;
}
// 每次播放窗口开启/重建时，刷新一次 drops（确保看起来每次都不太一样）
watch(isActive, (v) => {
  if (v) buildDrops();
});
watch(playKey, () => buildDrops());
</script>
<style scoped>
.p6c50 {
  position: absolute;
  inset: 0;
  pointer-events: none;
  z-index: 7;
  /* 如果你的页面有 transform:scale 之类，这里不额外加 transform，避免影响居中 */
}
.rain {
  position: absolute;
  inset: 0;
  overflow: hidden;
}
/* 单个雨点：关键是纯 CSS keyframes；随机量通过 CSS 变量注入 */
.drop {
  position: absolute;
  top: -36px;                 /* 从顶部上方一些位置出现 */
  font-size: 22px;
  opacity: 0;
  /* 仅 transform/opacity 动画，性能稳 */
  will-change: transform, opacity;
  /* 动画参数（由行内 style 注入）： 
     animation-delay / animation-duration / --sx / --ex / --r0 / --r1 / --s
  */
  animation-name: p6c50-fall;
  animation-timing-function: cubic-bezier(0.25, 1, 0.35, 1);
  animation-fill-mode: both;
}
/* 关键帧：自上而下落，过程中轻旋转 + 轻漂移 + 轻缩放 */
@keyframes p6c50-fall {
  0%   { opacity: 0; transform: translate3d(var(--sx, 0px), 0vh, 0) rotate(var(--r0, 0deg)) scale(var(--s, 1)); }
  10%  { opacity: 1; }
  65%  { opacity: 1; }
  100% { opacity: 0; transform: translate3d(var(--ex, 0px), 110vh, 0) rotate(var(--r1, 0deg)) scale(var(--s, 1)); }
}
</style>
