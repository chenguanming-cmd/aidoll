<template>
  <div v-if="visible" :style="layoutStyle">
    <img :src="iconPath" alt="系统消息图标" style="width: 100%; height: 100%; object-fit: contain;">
  </div>
</template>
<script lang="ts" setup>
import { IProps } from './P_14_C_5_inside_Obj';
import { useControl } from './P_14_C_5_control';
import { useComponentStyles } from './P_14_C_5_inside_UI';
import { iconPath } from './P_14_C_5_U6_assets';
const props = defineProps<IProps>();
const { visible } = useControl(props);
const { layoutStyle } = useComponentStyles(props);
</script>