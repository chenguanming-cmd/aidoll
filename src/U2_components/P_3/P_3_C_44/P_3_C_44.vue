<template>
  <div v-if="state.isVisible" :style="[componentStyle]" :class="containerClasses">
    <div :style="circleStyle">
      <svg width="100%" height="100%" viewBox="0 0 100 100" style="position: absolute; top:0; left:0; transform: rotate(-90deg); pointer-events: none;">
         <circle cx="50" cy="50" r="45" stroke="rgba(255,255,255,0.15)" stroke-width="6" fill="none"></circle>
         <circle cx="50" cy="50" r="45" stroke="#FFD700" stroke-width="6" fill="none" 
           stroke-linecap="round"
           :stroke-dasharray="circleDashArray" 
           :stroke-dashoffset="circleDashOffset"
           style="transition: stroke-dashoffset 0.5s linear;">
         </circle>
      </svg>

      <span :style="innerTextStyle">{{ state.rewardAmount }}</span>
    </div>

    <div :style="bottomLabelStyle">
      {{ formattedFeedbackText }}
    </div>
  </div>
</template>

<script lang="ts" setup>
import { useControl } from './P_3_C_44_control';
import { useComponentStyles } from './P_3_C_44_inside_UI';
import { useText } from './P_3_C_44_inside_utils';
import { P_3_C_44_inside_State } from './P_3_C_44_inside_State';

// 无 Props 传入
defineProps({});

// 初始化控制逻辑
useControl();

// 获取样式和文本
const { componentStyle, circleStyle, innerTextStyle, bottomLabelStyle } = useComponentStyles();
const { containerClasses, formattedFeedbackText, circleDashArray, circleDashOffset } = useText();
const state = P_3_C_44_inside_State;
</script>

<style scoped>
/* 进入动画 */
.p-3-c-44-sr-window {
  animation: fadeInScale 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
}

@keyframes fadeInScale {
  from { opacity: 0; transform: scale(0.8) translateY(10px); }
  to { opacity: 1; transform: scale(1) translateY(0); }
}
</style>
