<template>
  <div 
    :style="[componentStyle, buttonStyle]" 
    @click="handleClick"
  >
    <img 
      :src="iconPath" 
      alt="转发按钮" 
      style="width: 100%; height: 100%; object-fit: contain;"
    >
  </div>
</template>
<script lang="ts" setup>
import { IProps, IEmits } from './P_11_C_12_inside_Obj';
import { useControl } from './P_11_C_12_control'; 
import { useComponentStyles } from './P_11_C_12_inside_UI';
import { useButton } from './P_11_C_12_inside_utils'; 
import { iconPath } from './P_11_C_12_U6_assets';
const props = defineProps<IProps>();
const emit = defineEmits<IEmits>();
const { handleClick } = useControl(props, emit);
const { componentStyle } = useComponentStyles(props);
const { buttonStyle } = useButton(props);
</script>