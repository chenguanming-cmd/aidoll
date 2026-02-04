<template>
  <div class="p21c23" role="progressbar"
       :aria-valuenow="progress"
       aria-valuemin="0" aria-valuemax="100"
       :class="['level-' + currentLabel]">
    <div class="wrap">
      <!-- 进度条（当前等级内 0~100） -->
      <!-- 仅模板小改：满格时加 full 类 -->
      <div class="track" :class="{ full: progress >= 100 }">
        <div class="fill" :style="{ height: progress + '%' }">
          <div v-if="progress > 0" class="cap"></div>
        </div>
      </div>
      <!-- 顶端：下一等级 -->
      <div v-if="hasNext" class="marker marker-top" :class="topClasses">
        <img v-if="imgFor(nextLabel)" class="marker-img" :src="imgFor(nextLabel)!" :alt="nextLabel" />
        <span v-else class="marker-text">{{ nextLabel }}</span>
      </div>
      <!-- 底端：当前等级 -->
      <div class="marker marker-bottom" :class="bottomClasses">
        <img v-if="imgFor(currentLabel)" class="marker-img" :src="imgFor(currentLabel)!" :alt="currentLabel" />
        <span v-else class="marker-text">{{ currentLabel }}</span>
      </div>
    </div>
    <div v-if="showLabel" class="label">
      {{ currentLabel }} · {{ Math.round(progress) }}%
    </div>
  </div>
</template>
<script lang="ts" setup>
import { ref, computed } from 'vue';
import type { Level } from './P_21_C_23_inside_State'
import { clampPercent } from './P_21_C_23_inside_utils'
import { DELTA_GOOD, DELTA_PERFECT, DELTA_MISS } from './P_21_C_23_U9_domain'
const LEVELS: Level[] = ['Normal','Premium','Rare','SR','SSR']
const props = defineProps<{ initial?: number; showLabel?: boolean }>()
const emit = defineEmits<{
  (e: 'level-change', level: Level): void
  (e: 'update:value', value: number): void
}>()
const showLabel = computed(() => props.showLabel ?? false)
/** 等级与进度（每级独立 0~100） */
const stageIdx = ref(0)
const progress = ref(clampPercent(props.initial ?? 0))
const currentLabel = computed(() => LEVELS[stageIdx.value])
const nextLabel    = computed(() => LEVELS[stageIdx.value + 1] ?? 'MAX')
const hasNext      = computed(() => stageIdx.value < LEVELS.length - 1)
/** 级别图片映射（Normal 无图） */
const LEVEL_IMG: Partial<Record<Level, string>> = {
  Premium: '../static/ClickReveal/level/Premium.png',
  Rare:    '../static/ClickReveal/level/Rare.png',
  SR:      '../static/ClickReveal/level/SR.png',
  SSR:     '../static/ClickReveal/level/SSR.png',
}
function imgFor(label: string): string | null {
  return (LEVEL_IMG as any)[label] ?? null
}
/** 顶/底标识状态 */
const topPop = ref(false)
const bottomPop = ref(false)
const pendingAdvance = ref(false)
const topClasses = computed(() => ({
  pending: progress.value < 100,
  hit: progress.value >= 100,
  pop: topPop.value
}))
const bottomClasses = computed(() => ({
  hit: true,
  pop: bottomPop.value
}))
/** 规则：good +10 / perfect +30 / miss -20 */
function applyDelta(delta: number) {
  if (pendingAdvance.value) {
    if (delta > 0 && hasNext.value) {
      pendingAdvance.value = false
      stageIdx.value += 1
      bottomPop.value = true
      emit('level-change', LEVELS[stageIdx.value])
      progress.value = 0
      emit('update:value', progress.value)
      window.setTimeout(() => { bottomPop.value = false }, 450)
    } else {
      return
    }
  }
  if (!delta) return
  let target = clampPercent(progress.value + delta)
  if (target >= 100) {
    progress.value = 100
    emit('update:value', progress.value)
    topPop.value = true
    window.setTimeout(() => { topPop.value = false }, 500)
    if (hasNext.value) pendingAdvance.value = true
    return
  }
  if (target <= 0) target = 0
  progress.value = target
  emit('update:value', progress.value)
}
function good()    { applyDelta(DELTA_GOOD) }
function perfect() { applyDelta(DELTA_PERFECT) }
function miss()    { applyDelta(DELTA_MISS) }
function set(v: number) { progress.value = clampPercent(v); emit('update:value', progress.value) }
function reset()   { progress.value = 0; stageIdx.value = 0; pendingAdvance.value = false; emit('level-change', LEVELS[0]); emit('update:value', 0) }
defineExpose({ good, perfect, miss, set, reset })
</script>
<style scoped>
.p21c23{
  --bar-width: 22px;
  --bar-height: 260px;
  --bar-radius: 11px;
  --pad: 4px;
  --bg-dark-1:#0e1014;
  --bg-dark-2:#1b1f27;
  --stroke:#222631;
  --glow: rgba(251,95,202, .55);
  --fill-1:#ff8fb0;
  --fill-2:#FB5FCA;
  --marker-img-h: 108px;
  width: max(var(--bar-width), 22px);
  display: inline-flex;
  flex-direction: column;
  align-items: center;
  user-select: none;
}
.wrap{ position: relative; display: inline-block; }
.track{
  position: relative;
  width: var(--bar-width);
  height: var(--bar-height);
  border-radius: var(--bar-radius);
  padding: var(--pad);
  box-sizing: border-box;
  background: linear-gradient(180deg, var(--bg-dark-2), var(--bg-dark-1));
  box-shadow: inset 0 0 0 1px var(--stroke), 0 2px 8px rgba(0,0,0,.35);
  overflow: hidden; /* 让伪元素光效裁剪在条内 */
}
.fill{
  position: absolute;
  left: var(--pad);
  right: var(--pad);
  bottom: var(--pad);
  border-radius: calc(var(--bar-radius) - var(--pad));
  background: linear-gradient(180deg, var(--fill-1), var(--fill-2));
  transition: height .25s ease-out;
  box-shadow: inset 0 0 8px rgba(255,255,255,.15), inset 0 -6px 10px rgba(0,0,0,.2);
}
.cap{
  position: absolute;
  top: 0; left: 0; right: 0;
  height: 14px;
  border-radius: 8px;
  background: rgba(255,255,255,.18);
  box-shadow: 0 0 14px var(--glow), 0 -2px 8px rgba(0,0,0,.15) inset;
}
/* 顶 / 底 标识 */
.marker{
  position: absolute;
  left: 50%;
  transform: translate(-50%, 30%);
  pointer-events: none;
  text-align: center;
  white-space: nowrap;
}
.marker-top{
  bottom: calc(var(--bar-height) + 8px);
  transform-origin: 50% 100%;
}
.marker-bottom{
  bottom: 0;
  transform: translate(-50%, 100%);
  transform-origin: 50% 0%;
}
.marker-img{ height: var(--marker-img-h); display: block; }
.marker-text{ font-size: 12px; letter-spacing: .2px;}
.marker.pending .marker-text{ color:#8a909c; font-weight:500; opacity:.85; height: auto; }
.marker.pending .marker-img{ filter: grayscale(1) brightness(.75) contrast(1.05); opacity:.85; }
.marker.hit .marker-text{
  color:#FB5FCA; font-weight:900;
  text-shadow:0 0 10px rgba(251,95,202,.75), 0 0 22px rgba(251,95,202,.45);
}
.marker.hit .marker-img{
  filter: none;
  -webkit-filter: drop-shadow(0 0 8px rgba(251,95,202,.6)) drop-shadow(0 0 18px rgba(251,95,202,.35));
  filter: drop-shadow(0 0 8px rgba(251,95,202,.6)) drop-shadow(0 0 18px rgba(251,95,202,.35));
}
.marker.pop{ animation: p21-top-wobble .95s cubic-bezier(.2,.8,.2,1) both; }
@keyframes p21-top-wobble{
  0%   { transform: translate(-50%, 0) scale(0.85) rotate(0deg);  opacity: .7; }
  18%  { transform: translate(-50%, 0) scale(1.55) rotate(-7deg); opacity: 1; }
  38%  { transform: translate(-50%, 0) scale(1.20) rotate(6deg);  }
  58%  { transform: translate(-50%, 0) scale(1.34) rotate(-5deg); }
  78%  { transform: translate(-50%, 0) scale(1.12) rotate(3deg);  }
  100% { transform: translate(-50%, 0) scale(1.00) rotate(0deg);  }
}
.marker-bottom.pop{ animation: p21-bottom-pop .45s ease-out both; }
@keyframes p21-bottom-pop{
  0%   { transform: translate(-50%, 100%) scale(.85); opacity: .7; }
  45%  { transform: translate(-50%, 100%) scale(1.25); opacity: 1; }
  100% { transform: translate(-50%, 100%) scale(1.00); }
}
/* 等级整体发光可微调 */
.level-Normal{ --glow: rgba(251,95,202, .35) }
.level-Premium{ --glow: rgba(251,95,202, .45) }
.level-Rare{ --glow: rgba(251,95,202, .55) }
.level-SR{ --glow: rgba(251,95,202, .65) }
.level-SSR{ --glow: rgba(251,95,202, .75) }
.label{
  margin-top: 8px;
  opacity: .85;
  color: #c9d1d9;
}
/* ====== 夸张版：满格呼吸 + 扫光 + 强外晕（仅样式改，不动脚本） ====== */
.track.full{
  /* 大幅度呼吸，配合强外部光晕 */
  animation: p21-track-breathe 1.1s ease-in-out infinite;
  box-shadow:
    inset 0 0 0 1px rgba(255,255,255,.45),
    0 8px 18px rgba(0,0,0,.35),
    0 0 36px rgba(255,255,255,.45),
    0 0 120px rgba(255,255,255,.35);
}
/* 内部“白色柔光罩”（更强、更白） */
.track.full::after{
  content:'';
  position: absolute;
  inset: calc(var(--pad) + 1px);
  border-radius: calc(var(--bar-radius) - var(--pad));
  pointer-events: none;
  background:
    radial-gradient(120% 80% at 50% 85%,
      rgba(255,255,255,0.95) 0%,
      rgba(255,255,255,0.70) 25%,
      rgba(255,255,255,0.22) 55%,
      rgba(255,255,255,0.00) 72%);
  opacity: 0;
  filter: blur(7px);
  animation: p21-track-gleam 1.1s ease-in-out infinite;
  will-change: opacity, filter;
  z-index: 1;
}
/* 夸张扫光条（从下向上穿越），与呼吸叠加更“超载” */
.track.full::before{
  content:'';
  position: absolute;
  left: calc(var(--pad) + 1px);
  right: calc(var(--pad) + 1px);
  height: 48%;
  border-radius: calc(var(--bar-radius) - var(--pad));
  transform: translateY(110%);
  background:
    linear-gradient(180deg,
      rgba(255,255,255,0.00) 0%,
      rgba(255,255,255,0.85) 30%,
      rgba(255,255,255,0.95) 50%,
      rgba(255,255,255,0.50) 70%,
      rgba(255,255,255,0.00) 100%);
  filter: blur(6px);
  opacity: .0;
  animation: p21-track-scan 1.1s ease-in-out infinite;
  z-index: 1;
}
/* 填充在满格时也更亮、更饱和些（视觉更“爆”） */
.track.full .fill{
  background: linear-gradient(180deg, #ffd6e8 0%, #ff8fb0 60%, #ff76dc 100%);
  filter: saturate(1.25) brightness(1.15);
  box-shadow:
    inset 0 0 12px rgba(255,255,255,.35),
    inset 0 -10px 16px rgba(0,0,0,.25);
  animation: p21-fill-flare 1.1s ease-in-out infinite;
}
/* 叠层顺序：fill 在下，两个光效伪元素在中，cap 在上 */
.fill{ position: absolute; z-index: 0; }
.fill .cap{ position: absolute; z-index: 2; }
/* —— 动画 —— */
@keyframes p21-track-breathe{
  0%{
    box-shadow:
      inset 0 0 0 1px rgba(255,255,255,.30),
      0 6px 14px rgba(0,0,0,.30),
      0 0 26px rgba(255,255,255,.30),
      0 0 80px rgba(255,255,255,.22);
    filter: brightness(1) saturate(1);
  }
  50%{
    box-shadow:
      inset 0 0 0 1px rgba(255,255,255,.80),
      0 10px 22px rgba(0,0,0,.25),
      0 0 64px rgba(255,255,255,.60),
      0 0 160px rgba(255,255,255,.45);
    filter: brightness(1.25) saturate(1.2);
  }
  100%{
    box-shadow:
      inset 0 0 0 1px rgba(255,255,255,.30),
      0 6px 14px rgba(0,0,0,.30),
      0 0 26px rgba(255,255,255,.30),
      0 0 80px rgba(255,255,255,.22);
    filter: brightness(1) saturate(1);
  }
}
@keyframes p21-track-gleam{
  0%   { opacity: 0.00; filter: blur(7px); }
  40%  { opacity: 0.75; filter: blur(6px); }
  60%  { opacity: 0.90; filter: blur(6px); }
  100% { opacity: 0.00; filter: blur(7px); }
}
@keyframes p21-track-scan{
  0%   { transform: translateY(110%); opacity: 0.0; }
  20%  { opacity: .85; }
  60%  { opacity: .85; }
  100% { transform: translateY(-60%); opacity: 0.0; }
}
@keyframes p21-fill-flare{
  0%   { filter: saturate(1.0) brightness(1.05); }
  50%  { filter: saturate(1.35) brightness(1.25); }
  100% { filter: saturate(1.0) brightness(1.05); }
}
/* 降噪：用户偏好减少动态时停用动画 */
@media (prefers-reduced-motion: reduce){
  .track.full,
  .track.full::after,
  .track.full::before,
  .track.full .fill{
    animation: none !important;
  }
}
</style>
