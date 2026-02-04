<!-- /U2_components/P_6/P_6_C_52/P_6_C_52.vue -->
<template>
  <div
    class="p6c52-root"
    :class="{ disabled: props.disabled }"
    :style="rootStyle"
    @click="onPull"
    role="button"
    aria-label="pull lever"
    :aria-disabled="props.disabled ? 'true' : 'false'"
  >
    <div class="lever" :class="{ 'is-animating': isAnimating }">
      <div class="handle" :class="{ pulled: isAnimating }"></div>
      <div class="ball" :class="{ moved: isAnimating }"></div>
    </div>
  </div>
</template>
<script lang="ts" setup>
import { ref } from 'vue';
import { IProps, IEmits } from './P_6_C_52_inside_Obj';
import { useControl } from './P_6_C_52_control';
import { useUI } from './P_6_C_52_inside_UI';
const props = defineProps<IProps>();
const emit = defineEmits<IEmits>();
const isAnimating = ref(false);
const DURATION = 1500;
const { rootStyle } = useUI(props);
const { emitPull } = useControl(props, emit);
function onPull() {
  if (props.disabled || isAnimating.value) return;
  isAnimating.value = true;
  emitPull();
  window.setTimeout(() => { isAnimating.value = false; }, DURATION + 100);
}
</script>
<style scoped>
.p6c52-root {
  position: absolute;        /* 位置完全由 styleOverrides 控制 */
  z-index: 5;
  pointer-events: auto;
  user-select: none;
}
.p6c52-root.disabled { opacity: .5; cursor: not-allowed; }
/* 容器自适应：宽高100%填满父容器（例如 48×153） */
.lever {
  position: relative;
  width: 100%;
  height: 100%;
  margin: 0 auto;
  background: radial-gradient(
    circle at 100% 50%,   /* 高光位置 */
    #510036 0%,
    #000 100%
  );
  border: 6px solid rgba(0,0,0,0.35);      /* 用更细的边保证小尺寸不拥挤 */
  border-radius: 14px;
  cursor: pointer;
  box-shadow: 0 6px 14px rgba(83,0,57,1), inset 0 0 6px rgba(0,0,0,1);
  /* ★ 新增：轻微呼吸动画 & 悬停微放大 */
  transition: transform 180ms ease;
  animation: idlePulse 2400ms ease-in-out infinite;
  transform-origin: 50% 50%;
}
/* 禁用时取消吸引动画 */
.p6c52-root.disabled .lever { animation: none !important; }
/* 正在播放摇杆关键帧时，暂停吸引动画，避免视觉冲突 */
.lever.is-animating { animation: none !important; transform: none; }
/* 悬停时稍微放大，同时暂停脉冲（更专注 hover 态） */
.p6c52-root:not(.disabled) .lever:hover {
  transform: scale(1.04);
  animation-play-state: paused;
}
/* 杆身：宽度按容器宽度 36%，水平置中（改为径向渐变） */
.lever .handle {
  position: absolute;
  left: 32%;
  width: 43%;
  top: 50%;
  height: 50%;
  background: radial-gradient(
    circle at 0% 0%,   /* 高光位置 */
    #510036 0%,
    #e24fb6 100%
  );
  border-radius: 10px;
  transform-origin: 50% 0;
  transform: rotate(180deg);
}
/* 球头：相对容器宽度做 140% 的尺寸，视觉更“夸张” */
.lever .ball {
  position: absolute;
  top: 0;
  left: 50%;
  width: 140%;
  aspect-ratio: 1/1;                /* 保证圆形 */
  margin-left: -70%;
  margin-top: -20%;
  background: radial-gradient(circle at 35% 30%, #FF9BDE, #FF00AF);
  border-radius: 50%;
  /*  border: 2px solid #000; */
  box-sizing: border-box;
  transform-origin: 50% 50%;
  box-shadow: 0 4px 10px rgba(0,0,0,.45), inset 0 0 8px rgba(255,255,255,.35);
}
/* 动画触发（与 demo 时序保持一致） */
.lever.is-animating .handle.pulled { animation: triggered 1.5s linear forwards; }
.lever.is-animating .ball.moved    { animation: move 1.5s linear forwards; }
/* ★ 新增：吸引点击的轻微“呼吸”动画（不打扰内部关键帧） */
@keyframes idlePulse {
  0%   { transform: scale(1); }
  50%  { transform: scale(1.08); }   /* 轻微放大（≈3%） */
  100% { transform: scale(1); }
}
/* 关键帧 - 杆身 */
@keyframes triggered {
  22.49% { transform: rotate(180deg); }
  22.5%  { height: 0%; transform: rotate(0deg); }
  45%    { height: 50%; }
  55%    { height: 50%; }
  77.49% { transform: rotate(0deg); }
  77.5%  { height: 0%; transform: rotate(180deg); }
  100%   { height: 50%; }
}
/* 关键帧 - 球头 */
@keyframes move {
  22.5% { transform: scale(1.2); }
  45%   { top: 100%; transform: scale(1); }
  55%   { top: 100%; transform: scale(1); }
  77.5% { transform: scale(1.2); }
  100%  { top: 0%; transform: scale(1); }
}
/* 尊重系统的“减少动态效果”偏好 */
@media (prefers-reduced-motion: reduce) {
  .lever { animation: none !important; transition: none; }
}
</style>
