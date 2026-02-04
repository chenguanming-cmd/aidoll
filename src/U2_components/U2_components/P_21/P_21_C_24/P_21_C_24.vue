<template>
  <!-- 由父层定位（.p21c24-anchored）；只在 active 时显示 -->
  <div v-show="active" class="p21c24-fire" :style="rootStyle" aria-hidden="true">
    <!-- 核心火团（去掉黑边，换为柔和渐变） -->
    <div class="fire-core"></div>
    <!-- 亮斑粒子：用 rAF 驱动 translateY，避免黑色底 -->
    <div
      v-for="n in burnCountNum"
      :key="n"
      class="burn"
      :style="burnBaseStyle(n - 1)"
      :ref="setBurnRef(n - 1)"
    />
  </div>
</template>
<script lang="ts" setup>
import { ref, computed, onMounted, onBeforeUnmount, watch } from 'vue';
import type { P21C24Props } from './P_21_C_24_inside_State'
// props：保持与你之前一致
const props = withDefaults(defineProps<P21C24Props>(), {
  active: false,
  fireSize: 180,    // px
  burnSize: 40,     // px
  burnCount: 40,
  compressX: 0.38,  // 更尖一点
  blurPx: 12,
  contrast: 15,
  // hue/sat/light 如需扩展可在 State 里补，这里先不暴露
})
const active = computed(() => props.active)
const burnCountNum = computed(() => props.burnCount)
const rootStyle = computed(() => ({
  '--fire-size': props.fireSize + 'px',
  '--burn-size': props.burnSize + 'px',
  '--compress-x': String(props.compressX),
  '--blur': props.blurPx + 'px',
  '--contrast': String(props.contrast),
} as Record<string, string>))
/** —— rAF 粒子引擎 —— */
type Particle = {
  dur: number      // 持续时间 ms
  delay: number    // 起始偏移 ms
  spread: number   // 横向偏移 px
  height: number   // 亮斑高度 px
}
const travel = computed(() => props.fireSize + props.burnSize) // 垂直位移距离
const parts = ref<Particle[]>([])
const burnRefs = ref<HTMLElement[]>([])
function setBurnRef(i: number) {
  return (el: HTMLElement | null) => {
    if (el) burnRefs.value[i] = el
  }
}
// 稳定“随机”
function sRand(seed: number) {
  const x = Math.sin(seed * 9301 + 49297) * 233280
  return x - Math.floor(x)
}
function makeParticle(i: number): Particle {
  const r1 = sRand(i * 17 + 3)
  const r2 = sRand(i * 29 + 7)
  const r3 = sRand(i * 43 + 11)
  return {
    dur: 1000 + Math.round(r3 * 2000),      // 1.0s ~ 3.0s
    delay: Math.round(r2 * 2800),           // 0 ~ 2.8s
    spread: (r1 - 0.5) * props.fireSize,    // -0.5~0.5 * fireSize
    height: Math.max(6, Math.round(props.burnSize * (0.35 + r2 * 0.65))),
  }
}
function ensureParticles() {
  parts.value = Array.from({ length: props.burnCount }, (_, i) => makeParticle(i))
}
function burnBaseStyle(i: number) {
  const p = parts.value[i] || makeParticle(i)
  // 初始位置在容器底部中央（left 已居中），其余位移由 rAF 写入 transform
  return {
    height: p.height + 'px',
  } as Record<string, string>
}
let rafId = 0
let t0 = 0
function loop(ts: number) {
  if (!t0) t0 = ts
  const elapsed = ts - t0
  const dist = -travel.value // 负值向上
  const els = burnRefs.value
  const ps = parts.value
  for (let i = 0; i < els.length; i++) {
    const el = els[i]
    const p = ps[i]
    if (!el || !p) continue
    const t = ((elapsed + p.delay) % p.dur) / p.dur // 0~1
    const y = dist * t
    el.style.transform = `translate(${p.spread}px, ${y}px)`
  }
  rafId = requestAnimationFrame(loop)
}
onMounted(() => {
  ensureParticles()
  rafId = requestAnimationFrame(loop)
})
onBeforeUnmount(() => {
  cancelAnimationFrame(rafId)
  rafId = 0
  burnRefs.value = []
})
watch([() => props.burnCount, () => props.fireSize, () => props.burnSize], () => {
  // 尺寸/数量变化时重建参数
  ensureParticles()
})
// active 切换时启动/停止
watch(active, (on) => {
  if (on && !rafId) rafId = requestAnimationFrame(loop)
  if (!on && rafId) {
    cancelAnimationFrame(rafId)
    rafId = 0
  }
})
</script>
<style scoped>
.p21c24-fire{
  position: absolute;
  left: 50%;
  top: 0;
  transform: translate(-50%, -78%) scale(var(--compress-x), 1);
  pointer-events: none;
  z-index: 9;
  width: var(--fire-size);
  height: var(--fire-size);
  /* 视觉调和：避免一坨 */
  filter: blur(var(--blur)) contrast(var(--contrast));
}
/* 核心火团（无黑边） */
.fire-core{
  position: absolute;
  inset: 0;
  border-radius: 40%;
  box-sizing: border-box;
  /* 柔和的径向渐变：中心亮、边缘透明，避免“黑色底” */
  background:
    radial-gradient(closest-side at 50% 65%,
      rgba(255, 230, 120, 0.95) 0%,
      rgba(255, 185, 0, 0.70) 45%,
      rgba(255, 153, 0, 0.0) 70%);
}
/* 亮斑粒子（不再使用黑色圆点） */
.burn{
  position: absolute;
  /* 起点在容器底部中心 */
  top: var(--fire-size);
  left: calc(50% - var(--burn-size) / 2);
  width: var(--burn-size);
  border-radius: 999px;
  will-change: transform;
  opacity: 0.95;
  /* 亮斑渐变，配合父层滤镜，视觉就是“发光火舌尖” */
  background:
    radial-gradient(circle at 50% 50%,
      rgba(255,255,255,0.95) 0%,
      rgba(251,95,202,0.85) 45%,
      rgba(255,170,0,0.00) 70%);
}
</style>
