<template>
  <img :src="imageSource" alt="视频小图" :style="componentStyle" @error="handleError" />
</template>
<script lang="ts" setup>
// 说明：withDefaults 为编译器宏，无需从 vue 显式导入
import type { IProps } from './P_10_C_15_inside_Obj';
import { useControl } from './P_10_C_15_control';
import { useComponentStyles } from './P_10_C_15_inside_UI';
import { useImage } from './P_10_C_15_inside_utils';
// [Fix] Correctly closed the withDefaults function call
const props = withDefaults(defineProps<IProps>(), {
  src: '',
});
const emit = defineEmits([]);
useControl(props, emit);
const { componentStyle } = useComponentStyles(props);
const { imageSource, handleError } = useImage(props);
</script>
