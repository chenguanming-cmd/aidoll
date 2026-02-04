<template>
  <img :src="imageSource" alt="卡片小图" :style="componentStyle" @error="handleError" />
</template>
<script lang="ts" setup>
import type { IProps } from './P_10_C_11_inside_Obj';
import { useControl } from './P_10_C_11_control';
import { useComponentStyles } from './P_10_C_11_inside_UI';
import { useImage } from './P_10_C_11_inside_utils';
// [Fix] Use withDefaults to prevent missing prop warning if parent passes undefined
const props = withDefaults(defineProps<IProps>(), {
  src: '',
});
const emit = defineEmits([]);
useControl(props, emit);
const { componentStyle } = useComponentStyles(props);
const { imageSource, handleError } = useImage(props);
</script>
