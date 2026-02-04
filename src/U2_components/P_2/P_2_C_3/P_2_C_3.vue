<template>
  <div :style="ui.titleStyle">
    <transition name="fade" mode="out-in">
      <span :key="title" class="chapter-title">{{ title }}</span>
    </transition>
  </div>
</template>
<script setup lang="ts">
// [Fix] Removed 'defineProps' import
import { ui } from './P_2_C_3_inside_UI';
// 定义 Props
const props = defineProps<{
  title: string;
  error?: boolean;
}>();
</script>
<style scoped>
.chapter-title {
  display: block;
  width: 80%;
  margin: 0 auto;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
/* 简单的淡入淡出动画 */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>