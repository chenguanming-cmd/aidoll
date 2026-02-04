<template>
  <div class="game-container">
    <div v-if="isFlashing" class="flash-overlay"></div>

    <!-- 背景/场景层 -->
    <P_21_C_9 />
    <div id="p21-transition-layer" class="layer-transition"></div>
    <P_21_C_16 />

    <!-- 音轨区：视频阶段隐藏 -->
    <div id="note-track" class="game-element" v-show="phase !== 'VIDEO_STAGE'">
      <P_21_C_10
        v-for="note in visibleNotes"
        :key="note.id"
        :id="`note-${note.id}`"
        :noteState="note.state"
        :noteStyle="noteStyles[note.id] || { opacity: 0 }"
      />
    </div>

    <!-- 连续成功进度环：视频阶段隐藏 -->
    <P_21_C_15 v-show="phase !== 'VIDEO_STAGE'" />
    <!-- 计分面板：视频阶段隐藏 -->
    <P_21_C_17 v-show="phase !== 'VIDEO_STAGE'" />
    <P_21_C_18 />

    <!-- 判定按钮：视频阶段隐藏 -->
    <P_21_C_7 :isActive="isActive" @hit="handleHit" v-show="phase !== 'VIDEO_STAGE'" />
    <!-- 判定贴图：视频阶段隐藏 -->
    <P_21_C_4 :result="judgeResult" v-show="phase !== 'VIDEO_STAGE'" />

    <!-- 判定竖条 + 火焰：视频阶段也显示 -->
    <div class="p21c23-anchor-stack game-element" style="left:370px; top:300px;">
      <!-- 判定进度竖条（锚） -->
      <P_21_C_23
        ref="judgeBar"
        class="p21c23-anchored"
        style="--bar-width:26px; --bar-height:276px;"
        @update:value="onJudgeBarValue"
      />
      <!-- 火焰：首次满格后常亮；每次再次满格，范围比上次更大 -->
      <P_21_C_24
        v-show="showFire"
        class="p21c24-anchored"
        :active="showFire"
        :fireSize="fireSizePx"
        :burnSize="burnSizePx"
        :burnCount="burnCountN"
        :compressX="compressXScale"
      />
    </div>

    <!-- 视频层 -->
    <video
      ref="videoRef"
      class="video-player"
      v-show="phase === 'VIDEO_STAGE'"
      :src="videoSrc"
      :style="{ transform: `scale(${videoBreathScale})` }"
      preload="auto"
      autoplay
      playsinline
      muted
      crossorigin="anonymous"
      @ended="onVideoEnded"
    ></video>

    <!-- 粉色呼吸光圈 -->
    <P_21_C_19 />

    <!-- 起始遮罩 -->
    <div v-if="showOverlay" id="start-screen">
      <div class="overlay-stack">
        <p ref="overlayTextRef" class="start-text">{{ overlayText }}</p>
        <div class="btn-row" :class="{ starting: isStarting }">
          <P_21_C_14
            v-if="phase === 'LOADING'"
            size="lg"
            color="#ff6bd6"
            :class="{ 'start-btn--pressed': isPressing || isStarting }"
            @click="onOverlayClick"
            @mousedown="onPressStart"
            @mouseup="onPressEnd"
            @mouseleave="onPressEnd"
          >
            CLICK TO START
          </P_21_C_14>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
/**
 * 需求实现：
 * 1) 第一次拉满后：火焰显示并保持常亮（不再因为进度回落而隐藏）
 * 2) 以后每次再次拉满（新等级达到 100）：火焰范围进一步增大
 * 做法（不改 P_21_C_23 内部逻辑）：
 * - 监听 @update:value，捕获 progress 从 <100 -> 100 的“边沿事件”来累计 fillCount
 * - showFire：首次满格设为 true 后不再置回 false
 * - 将 P_21_C_24 的 fireSize/burnSize/burnCount/compressX 设为 fillCount 的函数
 */
import { ref, watch, computed } from 'vue'

import P_21_C_7 from '../P_21_C_7/P_21_C_7.vue'
import P_21_C_9 from '../P_21_C_9/P_21_C_9.vue'
import P_21_C_10 from '../P_21_C_10/P_21_C_10.vue'
import P_21_C_14 from '../P_21_C_14/P_21_C_14.vue'
import P_21_C_4 from '../P_21_C_4/P_21_C_4.vue'
import P_21_C_15 from '../P_21_C_15/P_21_C_15.vue'
import P_21_C_16 from '../P_21_C_16/P_21_C_16.vue'
import P_21_C_17 from '../P_21_C_17/P_21_C_17.vue'
import P_21_C_18 from '../P_21_C_18/P_21_C_18.vue'
import P_21_C_19 from '../P_21_C_19/P_21_C_19.vue'

import P_21_C_24 from '../P_21_C_24/P_21_C_24.vue'
import P_21_C_23 from '../P_21_C_23/P_21_C_23.vue'
import type { P21C23PublicAPI } from '../P_21_C_23/P_21_C_23_control'

import { useP21C6Control } from './P_21_C_6_control'

const {
  phase, videoRef, videoSrc, videoBreathScale,
  isFlashing,
  visibleNotes, noteStyles, showOverlay, overlayText, isActive,
  overlayTextRef,
  judgeResult,
  onOverlayClick, handleHit, onVideoEnded,
  isStarting,
  isPressing, onPressStart, onPressEnd,
} = useP21C6Control()

/** 进度竖条实例 */
const judgeBar = ref<P21C23PublicAPI | null>(null)

/** —— 火焰显隐与增长 —— */
const showFire = ref(false)          // 首次满格后置 true，保持不变
const prevProgress = ref(0)          // 记录上一帧进度
const fillCount = ref(0)             // 累计“满格事件”次数（从 1 开始增长）

function onJudgeBarValue(v: number) {
  // 捕获从 <100 -> 100 的边沿：只在跃迁到满格时计数一次
  if (prevProgress.value < 100 && v >= 100) {
    fillCount.value += 1
    showFire.value = true // 只要满过一次就常亮
  }
  prevProgress.value = v
}

/** 将命中结果 -> 进度变更（保持原有逻辑） */
watch(judgeResult, (r) => {
  if (!judgeBar.value || !r) return
  if (r === 'perfect') judgeBar.value.perfect()
  else if (r === 'good') judgeBar.value.good()
  else if (r === 'miss') judgeBar.value.miss()
})

/** —— 火焰参数随 fillCount 成长（可按需微调步进/上限） —— */
const BASE_FIRE_SIZE = 20      // 你当前项目里使用的小尺寸起点
const BASE_BURN_SIZE = 50
const BASE_BURN_COUNT = 10

const STEP_FIRE_SIZE = 16      // 每次满格火焰整体增宽/增高（更大的范围）
const STEP_BURN_SIZE = 4       // 粒子尺寸增长
const STEP_BURN_COUNT = 3      // 粒子数量增长（更热闹）

const MAX_STEP = 12            // 防止过大（可调）

const fireSizePx = computed(() => BASE_FIRE_SIZE + Math.min(fillCount.value, MAX_STEP) * STEP_FIRE_SIZE)
const burnSizePx = computed(() => BASE_BURN_SIZE + Math.min(fillCount.value, MAX_STEP) * STEP_BURN_SIZE)
const burnCountN = computed(() => BASE_BURN_COUNT + Math.min(fillCount.value, MAX_STEP) * STEP_BURN_COUNT)
/** 压缩比随能量升高略降，火焰更尖（设下限防止过窄） */
const compressXScale = computed(() => Math.max(0.30, 0.40 - Math.min(fillCount.value, MAX_STEP) * 0.02))
</script>

<style scoped>
.game-container {
  position: relative;
  width: 100%;
  height: 100%;
  overflow: hidden;
}

/* 视频层（位于下层，避免遮挡判定与火焰） */
.video-player {
  position: absolute;
  top: -50%;
  left: -15%;
  width: 150%;
  height: 200%;
  object-fit: cover;
  z-index: 5;
  transition: transform 0.4s ease-in-out;
  background: #000;
}

.flash-overlay {
  position: absolute;
  inset: 0;
  background: rgba(255, 255, 255, 0.7);
  z-index: 200;
}

.layer-transition {
  position: absolute;
  inset: 0;
  z-index: 900;
  pointer-events: none;
}

/* 音轨 */
#note-track {
  position: absolute;
  left: 0;
  bottom: 140px;
  width: 100%;
  height: 30px;
  z-index: 8;
}

/* 起始遮罩 */
#start-screen {
  position: absolute;
  inset: 0;
  background: rgba(0, 0, 0, 0.8);
  z-index: 300;
  display: flex;
  align-items: center;
  justify-content: center;
  backdrop-filter: blur(1px);
}

.start-text {
  color: #fff;
  font-size: 32px;
  font-weight: 700;
  letter-spacing: 1px;
  text-shadow:
    0 0 10px rgba(255, 105, 180, 0.75),
    0 0 24px rgba(255, 105, 180, 0.55);
  user-select: none;
  pointer-events: none;
  will-change: transform, opacity;
}
.start-text .split-char { display: inline-block; }

.overlay-stack {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 24px;
  padding: 0 16px;
  text-align: center;
}

.btn-row {
  display: flex;
  gap: 18px;
  flex-wrap: wrap;
  justify-content: center;
}
.btn-row.starting { pointer-events: none; }

.start-btn--pressed {
  position: relative;
  background: #ff6bd6 !important;
  color: #000 !important;
  border-color: #ff6bd6 !important;
  text-shadow: none !important;
  transform: translateY(1px) scale(0.98);
  box-shadow:
    0 0 336px rgba(255, 107, 214, 1),
    0 0 0px rgba(255, 107, 214, 0.45);
  transition:
    background 80ms ease,
    color 80ms ease,
    transform 80ms ease,
    box-shadow 80ms ease;
}
.start-btn--pressed::after {
  content: '';
  position: absolute;
  inset: -10px;
  border-radius: 999px;
  pointer-events: none;
  box-shadow:
    0 0 24px rgba(255, 107, 214, 0.75),
    0 0 64px rgba(255, 107, 214, 0.55),
    0 0 96px rgba(255, 107, 214, 0.35);
  opacity: 1;
  animation: p21-press-glow 480ms ease-out;
}
@keyframes p21-press-glow {
  0%   { opacity: 0.7; filter: blur(0); }
  35%  { opacity: 1;   filter: blur(1px); }
  100% { opacity: 0.9; filter: blur(0.5px); }
}

/* 叠放容器与层级：判定竖条（z=8），火焰（z=9 建议在其上一层） */
.p21c23-anchor-stack { position: absolute; }
.p21c23-anchored { position: relative; z-index: 8; }
/* 如需在判定图下一层，改 z-index 即可；默认放 9 在其上层更醒目 */
.p21c24-anchored { position: absolute; z-index: 7; left: 50%; top: -20%; transform: translate(-50%, -10%); }
</style>
