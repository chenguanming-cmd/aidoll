<template>
  <div :style="componentStyle" @click="handleClick" role="button">
    <img 
      :src="iconPath" 
      :alt="props.label" 
      style="width: 100%; height: 100%; object-fit: contain;"
    >
  </div>
</template>
<script lang="ts" setup>
import { IProps, IEmits } from './P_16_C_11_inside_Obj';
import { useControl } from './P_16_C_11_control';
import { useComponentStyles } from './P_16_C_11_inside_UI';
import { iconPath } from './P_16_C_11_U6_assets';
// [FID_P16_C11_001]
const props = defineProps<IProps>();
const emit = defineEmits<IEmits>();
const { componentStyle } = useComponentStyles();
const { handleClick } = useControl(props, emit);
</script>