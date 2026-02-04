<template>
  <!-- 覆盖全屏，透明底，不挡交互 -->
  <div :style="containerStyle" class="p6c48" aria-hidden="true">
    <!-- 触发时渲染，key 递增可强制重建节点从而重放动画 -->
    <div v-if="isActive" :key="playKey" class="heart-container" :style="innerStyle">
      <div class="heart h1">
        <svg width="80" height="80" viewBox="0 0 800 700" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <path d="m263.42 235.15c-66.24 0-120 53.76-120 120 0 134.76 135.93 170.09 228.56 303.31 87.574-132.4 228.56-172.86 228.56-303.31 0-66.24-53.76-120-120-120-48.048 0-89.402 28.37-108.56 69.188-19.161-40.817-60.514-69.188-108.56-69.188z" />
        </svg>
      </div>
      <div class="heart h2">
        <svg width="70" height="70" viewBox="0 0 800 700" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <path d="m263.42 235.15c-66.24 0-120 53.76-120 120 0 134.76 135.93 170.09 228.56 303.31 87.574-132.4 228.56-172.86 228.56-303.31 0-66.24-53.76-120-120-120-48.048 0-89.402 28.37-108.56 69.188-19.161-40.817-60.514-69.188-108.56-69.188z" />
        </svg>
      </div>
      <div class="heart h3">
        <svg width="68" height="68" viewBox="0 0 800 700" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <path d="m263.42 235.15c-66.24 0-120 53.76-120 120 0 134.76 135.93 170.09 228.56 303.31 87.574-132.4 228.56-172.86 228.56-303.31 0-66.24-53.76-120-120-120-48.048 0-89.402 28.37-108.56 69.188-19.161-40.817-60.514-69.188-108.56-69.188z" />
        </svg>
      </div>
    </div>
  </div>
</template>
<script lang="ts" setup>
import { ref, computed, watch, onBeforeUnmount } from 'vue';
import type { IProps } from './P_6_C_48_inside_Obj';
import { useUl as useUI } from './P_6_C_48_inside_UI'; // 你项目里导出名就是 useUl
const props = defineProps<IProps>();
/** 状态：是否播放 & 强制重建 key */
const isActive = ref(false);
const playKey = ref(0);
/** 当前播放的缩放比例（满=fullScale；未满=partialScale） */
const scaleRatio = ref(1);
/** 时长与比例的安全默认值 */
const duration = computed(() => Number(props.durationMs ?? 2000));
const fullScale = computed(() => Number(props.fullScale ?? 1));
const partialScale = computed(() => Number(props.partialScale ?? 0.3));
/** 包裹容器样式（从你的 UI hook 里拿） */
const { containerStyle } = useUI();
/** 把缩放叠加到原本的 translateX(-50%) 上 */
const innerStyle = computed(() => ({
  transform: `translateX(-50%) scale(${scaleRatio.value})`,
  WebkitTransform: `translateX(-50%) scale(${scaleRatio.value})`,
}));
let timer: number | null = null;
/** 统一播放函数：设置缩放 → 开启 → 定时关闭 */
function play(scale: number) {
  if (timer) {
    clearTimeout(timer);
    timer = null;
  }
  scaleRatio.value = scale;
  isActive.value = false;   // 先置 false 以保证 key 变化触发重建
  // 强制重建节点以重放 CSS 动画
  playKey.value++;
  isActive.value = true;
  timer = window.setTimeout(() => {
    isActive.value = false;
    timer = null;
  }, duration.value);
}
/** 满格触发：原比例 */
watch(() => props.triggerTick, () => {
  play(fullScale.value);
});
/** 未满触发：小比例 */
watch(() => props.partialTriggerTick, () => {
  play(partialScale.value);
});
onBeforeUnmount(() => {
  if (timer) clearTimeout(timer);
});
</script>
<style scoped>
.p6c48 {
  position: absolute;
  inset: 0;
  pointer-events: none;
  z-index: 6;
}
/* 将 3 个心的起点放在底部中间附近 */
.heart-container {
  position: absolute;
  left: 25%;
  top: 20vh;
  width: 4rem;
  height: 2rem;
}
/* 心的基样式 + 颜色 */
svg { fill: #FB5FCA; }
.heart { position: absolute; }
/* 三个心，按你的参考做错位与延迟 */
.h1 svg {
  opacity: 0;
  animation: heartUp 1.4s ease-in 0s 1 both;
}
.h2 svg {
  position: absolute;
  left: 1rem;
  opacity: 0;
  animation: heartUp 1.4s ease-in 0.3s 1 both;
}
.h3 svg {
  position: absolute;
  left: 0.5rem;
  opacity: 0;
  animation: heartUp 1.4s ease-in 0.6s 1 both;
}
/* 上浮淡入 → 顶部淡出 */
@keyframes heartUp {
  0%   { opacity: 0; transform: translate3d(0, 0, 0) rotate(10deg); }
  50%  { opacity: 1; }
  65%  { opacity: 1; }
  90%  { opacity: 0; transform: translate3d(0, -35vh, 0) scale(1.2) rotate(-10deg); }
  100% { opacity: 0; }
}
</style>
