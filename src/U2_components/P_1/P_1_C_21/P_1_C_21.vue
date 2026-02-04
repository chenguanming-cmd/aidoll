<template>
  <el-button
    v-bind="mergedProps"
    @click="handleClick"
  >
    {{ textContent }}
  </el-button>
</template>
<script setup lang="ts">
import { computed } from 'vue';
import { ElButton } from 'element-plus';
import { useControl } from './P_1_C_21_control';
import { useStore } from './P_1_C_21_U4_store';
// import { useUtil } from './P_1_C_21_U7_utils'; // 1. 删除了多余的 useUtil 导入
import type { UtilProps } from './P_1_C_21_U7_utils';
import { useUI } from './P_1_C_21_inside_UI';
// defineProps 会返回一个响应式对象，可以直接使用
const props = defineProps<UtilProps>();
const emit = defineEmits(['onClick']);
const { layoutStyle, textContent } = useUI();
// const { utilProps } = useUtil(props); // 2. 删除了 useUtil 的调用，直接使用 props 即可
const { store } = useStore();
const { handleClick } = useControl(props, emit);
// 3. 修正 computed 属性，直接使用 props，并移除错误的 .value
const mergedProps = computed(() => {
  return {
    ...props, // 直接展开 props，它包含了所有父组件传来的属性
    class: ['sweet-travel-button', props.class].join(' '), // 将自定义 class 与 props 中传入的 class 合并
    style: { ...layoutStyle.value, ...props.style }, // 将布局 style 与 props 中传入的 style 合并
  };
});
</script>
<style scoped>
.sweet-travel-button {
  transition: box-shadow 0.3s ease-in-out;
}
.sweet-travel-button:hover {
  box-shadow: 0px 0px 15px 0px rgba(251, 95, 202, 0.8);
}
</style>