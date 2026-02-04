<template>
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
import type { IProps } from './P_6_C_9_inside_Obj';
import { useUI } from './P_6_C_9_inside_UI';
import { useControl } from './P_6_C_9_control';
const props = defineProps<IProps>();
// 尺寸、颜色等基础样式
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
// 动态随 value 改变的样式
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
  text-shadow: 0 0 10px rgba(0,0,0, 0.55);
}
</style>
