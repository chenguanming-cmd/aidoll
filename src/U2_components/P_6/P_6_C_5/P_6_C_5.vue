<template>
  <!-- 无入侵：仍然是一个进度组件，只是样式从横条变成圆形液体泡泡 -->
  <div
    :style="containerStyle"
    role="progressbar"
    :aria-valuenow="clamped"
    aria-valuemin="0"
    aria-valuemax="100"
  >
    <div class="progress" :style="progressStyle">
      <div class="inner" :style="innerStyle">
        <!-- 两层水波，转速不同制造层次感 -->
        <div class="water water1" :style="waterStyle1"></div>
        <div class="water water2" :style="waterStyle2"></div>
        <div class="glare"></div>
        <div class="percent" :style="percentStyle">{{ clamped }}%</div>
      </div>
    </div>
  </div>
</template>
<script lang="ts" setup>
import type { P_6_C_5_Props } from './P_6_C_5_inside_Obj';
import { useUI } from './P_6_C_5_inside_UI';
import { useControl } from './P_6_C_5_control';
const props = defineProps<P_6_C_5_Props>();
// 静态尺寸与基础样式（位置、大小、颜色等）
const {
  containerStyle,
  progressStyleBase,
  innerStyleBase,
  percentBaseStyle,
  primary,
  alphaStrong,
  alphaWeak,
  innerSize,
} = useUI();
// 动态样式（随 value 改变水位/数值/发光强度等）
const {
  clamped,
  progressStyle,
  innerStyle,
  waterStyle1,
  waterStyle2,
  percentStyle,
} = useControl(props, {
  progressStyleBase,
  innerStyleBase,
  percentBaseStyle,
  primary,
  alphaStrong,
  alphaWeak,
  innerSize,
});
</script>
<style scoped>
@keyframes spin {
  from { transform: rotate(0deg); }
  to   { transform: rotate(360deg); }
}
/* 下面这些类只负责动画与通用形状；具体尺寸/位置走内联 style，便于按像素放在你现有布局 */
.progress {
  position: relative;
  border-radius: 50%;
}
.progress .inner {
  position: absolute;
  overflow: hidden;
  border-radius: 50%;
}
.progress .water {
  position: absolute;
  width: 200%;
  height: 200%;
  left: -50%;
  border-radius: 40%;
  animation-name: spin;
  animation-iteration-count: infinite;
  animation-timing-function: linear;
  will-change: transform, top;
}
.progress .water.water1 { animation-duration: 10s; }
.progress .water.water2 { animation-duration: 14s; }
.progress .glare {
  position: absolute;
  top: -120%;
  left: -120%;
  width: 200%;
  height: 200%;
  transform: rotate(45deg);
  border-radius: 50%;
  background-color: rgba(255, 255, 255, 0.15);
  pointer-events: none;
}
.progress .percent {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  text-align: center;
  user-select: none;
  pointer-events: none;
  text-shadow: 0 0 10px rgba(182, 42, 134, 0.6);
}
</style>
