<template>
  <div :style="componentStyle" @click="handleClick">
    <img 
      :src="iconPath" 
      alt="疑问按钮" 
      style="width: 100%; height: 100%; object-fit: contain;"
    >
  </div>
</template>
<script lang="ts" setup>
import { IProps, IEmits } from './P_15_C_6_inside_Obj';
import { useControl } from './P_15_C_6_control';
import { useComponentStyles } from './P_15_C_6_inside_UI';
import { iconPath } from './P_15_C_6_U6_assets';
const props = defineProps<IProps>();
const emit = defineEmits<IEmits>();
const { componentStyle } = useComponentStyles();
const { handleClick } = useControl(props, emit);
</script>