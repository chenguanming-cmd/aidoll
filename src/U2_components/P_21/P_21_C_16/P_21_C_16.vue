<template>
  <!-- 画面外圈电流边框（音波驱动 + 不裁剪） -->
  <div id="P_21_E_16" class="game-element">
    <!-- Filter defs 放大区域，避免裁剪 -->
    <svg class="defs" width="0" height="0" aria-hidden="true">
      <defs>
        <filter
          id="electric-displace"
          filterUnits="userSpaceOnUse"
          :x="filterBox.x"
          :y="filterBox.y"
          :width="filterBox.w"
          :height="filterBox.h"
        >
          <feTurbulence
            type="turbulence"
            :baseFrequency="baseFreq"
            numOctaves="2"
            seed="7"
            result="noise"
          />
          <feDisplacementMap
            in="SourceGraphic"
            in2="noise"
            xChannelSelector="R"
            yChannelSelector="G"
            :scale="dispScale"
          />
        </filter>
      </defs>
    </svg>
    <svg
      class="electric-svg"
      :width="viewW"
      :height="viewH"
      viewBox="0 0 440 956"
      preserveAspectRatio="none"
    >
      <!-- 柔和外层 -->
     <g :opacity="0.45">
        <rect
          :x="inner.x1" :y="inner.y1" :width="inner.w1" :height="inner.h1"
          :rx="inner.radius" :ry="inner.radius"
          :stroke="strokeColorSoft"
          stroke-width="6"
          fill="none"
          :filter="'url(#electric-displace)'"
          style="mix-blend-mode: screen;"
        />
      </g -->>
      主描边
      <g :opacity="0.95">
        <rect
          :x="inner.x2" :y="inner.y2" :width="inner.w2" :height="inner.h2"
          :rx="inner.radius" :ry="inner.radius"
          :stroke="strokeColor"
          stroke-width="2"
          fill="none"
          :filter="'url(#electric-displace)'"
        />
      </g>
<!--      次发光层
<!--      <g :opacity="0.8">
        <rect
          :x="inner.x3" :y="inner.y3" :width="inner.w3" :height="inner.h3"
          :rx="inner.radius" :ry="inner.radius"
          :stroke="strokeColor2"
          stroke-width="1"
          fill="none"
          :filter="'url(#electric-displace)'"
          style="mix-blend-mode: screen;"
        />
      </g> -->
    </svg>
    <!-- 背景柔光 -->
    <div class="bg-glow" :style="glowStyle" />
  </div>
</template>
<script lang="ts" setup>
import { useP21C16Control } from './P_21_C_16_control';
const {
  viewW, viewH,
  baseFreq, dispScale,
  strokeColor, strokeColor2, strokeColorSoft,
  inner, filterBox, glowStyle,
} = useP21C16Control();
</script>
<style scoped>
/* 居中对齐，匹配 440×956 画布 */
#P_21_E_16 {
  position: absolute;
  left: 50%;
  top: 50%;
  width: 445px;
  height: 956px;
  transform: translate(-50%, -50%);
  z-index: 6;           /* 在按钮/彩环之上，视频之下按需调整 */
  pointer-events: none;
}
.electric-svg {
  position: absolute;
  inset: 0;
  display: block;
  overflow: visible;     /* 自身不裁剪（保险） */
}
.bg-glow {
  position: absolute;
  inset: 0;
  border-radius: 24px;
  filter: blur(26px);
  opacity: 0.28;
  transform: scale(1.02);
  mix-blend-mode: screen;
}
.defs {
  position: absolute;
  width: 0;
  height: 0;
  overflow: hidden;
}
</style>
