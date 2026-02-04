<template>
  <div :style="containerStyle">
    <span :style="titleStyle">{{ props.title }}</span>
  </div>
</template>
<script lang="ts" setup>
import { IProps } from './P_7_C_18_inside_Obj';
import { useComponentStyles } from './P_7_C_18_inside_UI';
const props = defineProps<IProps>();
const { containerStyle, titleStyle } = useComponentStyles(props);
</script>