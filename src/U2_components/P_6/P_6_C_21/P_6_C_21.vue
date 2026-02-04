<template>
  <div :style="containerStyle" @click="handleClick" role="button" aria-label="Toggle gift panel">
    <img
      :src="iconPath"
      alt="礼物面板切换按钮"
      style="width: 100%; height: 100%; object-fit: contain;"
      draggable="false"
    />
  </div>
</template>
<script lang="ts" setup>
import { IProps, IEmits } from './P_6_C_21_inside_Obj';
import { useComponentStyles } from './P_6_C_21_inside_UI';
import { useControl } from './P_6_C_21_control';
import { useU6Assets } from './P_6_C_21_U6_assets';
const props = defineProps<IProps>();
const emit = defineEmits<IEmits>();
const { containerStyle } = useComponentStyles(props);
const { handleClick } = useControl(props, emit);
const { iconPath } = useU6Assets();
</script>
