<template>
  <div :style="componentStyle" class="p-3-c-45-container">
    <transition name="fade-move">
      <div v-if="state.currentFeedback" :style="pinkTextStyle" class="feedback-text">
        {{ feedbackDisplay }}
      </div>
    </transition>

    <div class="score-container" :style="scoreContainerStyle">
      <div :style="purpleTextStyle" class="score-value">
        {{ state.totalScore }}
      </div>
      <div :style="labelStyle" class="score-label">
        Total Score
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { IProps } from './P_3_C_45_inside_Obj';
import { useControl } from './P_3_C_45_control';
import { useComponentStyles, useTextStyles } from './P_3_C_45_inside_UI';
import { useFeedbackUtils } from './P_3_C_45_inside_utils';
import { state } from './P_3_C_45_inside_State';

const props = defineProps<IProps>();

// 初始化控制逻辑
const { addFeedback } = useControl(props);

// 获取样式
const { componentStyle, scoreContainerStyle } = useComponentStyles();
const { pinkTextStyle, purpleTextStyle, labelStyle } = useTextStyles();

// 获取显示的文本格式化
const { feedbackDisplay } = useFeedbackUtils();

// 暴露方法给父组件或测试使用
defineExpose({ addFeedback });
</script>

<style scoped>
.p-3-c-45-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  pointer-events: none; /* 避免阻挡点击 */
}

/* 反馈文本动画：淡入淡出 + 轻微位移 */
.fade-move-enter-active,
.fade-move-leave-active {
  transition: all 0.5s ease;
}

.fade-move-enter-from {
  opacity: 0;
  transform: translateY(10px);
}

.fade-move-leave-to {
  opacity: 0;
  transform: translateY(-10px);
}

.feedback-text {
  margin-bottom: 8px; /* 与分数的间距 */
  min-height: 24px;
  /* 确保文字在背景之上 */
  text-shadow: 0 2px 4px rgba(0,0,0,0.5);
}

.score-container {
  display: flex;
  flex-direction: column;
  align-items: center;
}
</style>
