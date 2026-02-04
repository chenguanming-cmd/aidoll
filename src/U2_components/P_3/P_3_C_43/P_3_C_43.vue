<template>
  <transition name="fade-slide">
    <div v-if="state.isVisible && state.currentToast" :style="componentStyle" :class="containerClasses">
      <span :style="textStyle">
        {{ toastText }}
      </span>
    </div>
  </transition>
</template>

<script lang="ts" setup>
import { computed } from 'vue';
import { IProps } from './P_3_C_43_inside_Obj';
import { useControl } from './P_3_C_43_control';
import { useComponentStyles } from './P_3_C_43_inside_UI';
import { useTextUtils } from './P_3_C_43_inside_utils';
import { state } from './P_3_C_43_inside_State';

const props = defineProps<IProps>();

// 初始化控制逻辑
const { addDropItem } = useControl(props);

// 样式逻辑
const { componentStyle, containerClasses } = useComponentStyles(props);
const { textStyle } = useTextUtils(props);

// 计算显示的文本
const toastText = computed(() => {
  if (!state.currentToast) return '';
  return state.currentToast.count > 1 
    ? `${state.currentToast.text} x${state.currentToast.count}` 
    : state.currentToast.text;
});

// 暴露方法给父组件（如果需要Ref调用）
defineExpose({
  addDropItem
});
</script>

<style scoped>
.fade-slide-enter-active,
.fade-slide-leave-active {
  transition: all 0.5s cubic-bezier(0.25, 0.8, 0.5, 1);
}
.fade-slide-enter-from,
.fade-slide-leave-to {
  opacity: 0;
  transform: translateY(20px); /* 从下方20px浮现 */
}
</style>
