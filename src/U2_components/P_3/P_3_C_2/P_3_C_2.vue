<template>
  <div
    :style="combinedStyle"
    @click="handleClick"
    v-on="interactionHandlers"
    :class="{ 'is-disabled': props.disabled }"
  >
    <img 
      :src="iconPath" 
      alt="章节按钮" 
      style="width: 100%; height: 100%; object-fit: contain;"
    >
  </div>
</template>

<script lang="ts" setup>
import { computed } from 'vue';
import type { CSSProperties } from 'vue';
import { useControl } from './P_3_C_2_control';
import { IProps, IEmits } from './P_3_C_2_inside_Obj';
import { layoutStyle } from './P_3_C_2_inside_UI';
import { iconPath } from './P_3_C_2_U6_assets';
// 1. 导入新的、由配置驱动的交互效果驱动器
import { useInteractionEffect } from '../../../U7_utils/Animate/A0001';
const props = defineProps<IProps>();
const emit = defineEmits<IEmits>();
const { handleClick } = useControl(props, emit);
// 2. 调用驱动器，并传入在 JSON 中定义的动画名称
const { interactionStyle, interactionHandlers } = useInteractionEffect('standardButtonHover');
// 3. 将组件自身布局与从驱动器获取的动画样式合并
const combinedStyle = computed(() => {
  return {
    ...layoutStyle,
    ...(interactionStyle.value as CSSProperties)
  };
});
</script>

<style scoped>
.is-disabled {
  opacity: 0.5;
  cursor: not-allowed;
  pointer-events: none;
}
</style>
