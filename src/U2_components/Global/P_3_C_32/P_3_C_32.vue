<template>
  <div
    v-if="props.visible"
    ref="animatedElement"
    :style="layoutStyle"
    @click="handleClick"
  >
    <img 
      :src="iconPath" 
      alt="手指点击提示" 
      style="width: 100%; height: 100%; object-fit: contain;"
    >
  </div>
</template>
<script lang="ts" setup>
import { ref } from 'vue';
import { useControl } from './P_3_C_32_control';
import { IProps, IEmits } from './P_3_C_32_inside_Obj';
import { layoutStyle } from './P_3_C_32_inside_UI';
// 正确地从其资源文件中导入 iconPath
import { iconPath } from './P_3_C_32_U6_assets';
// 导入动画驱动器
import { useContinuousAnimation } from '../../../U7_utils/Animate/A0002';
const props = defineProps<IProps>();
const emit = defineEmits<IEmits>();
const { handleClick } = useControl(props, emit);
// 创建一个 ref 来绑定到模板中的 div 元素
const animatedElement = ref<HTMLDivElement | null>(null);
// 调用驱动器，并传入元素 ref 和在 JSON 中定义的动画名称
useContinuousAnimation(animatedElement, 'P_3_C_32');
</script>