<template>
  <div :style="componentStyle" @click="handleClick">
    <img
      :src="buttonImagePath"
      alt="返回首页按钮"
      style="width: 100%; height: 100%; object-fit: cover;"
    />
  </div>
</template>
<script lang="ts" setup>
import { IProps } from './P_99_C_33_inside_Obj';
import { useControl } from './P_99_C_33_control';
import { useComponentStyles } from './P_99_C_33_inside_UI';
import { buttonImagePath } from './P_99_C_33_U6_assets';
const props = defineProps<IProps>();
const emit = defineEmits(['click']);
const { handleClick } = useControl(props, emit);
const { componentStyle } = useComponentStyles();
</script>