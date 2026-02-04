<template>
  <img :src="imageSource" alt="剧本小图" :style="componentStyle" @error="handleError" />
</template>
<script lang="ts" setup>
import type { IProps } from './P_10_C_13_inside_Obj';
import { useControl } from './P_10_C_13_control';
import { useComponentStyles } from './P_10_C_13_inside_UI';
import { useImage } from './P_10_C_13_inside_utils';
// [Fix] Correctly closed the withDefaults function call
const props = withDefaults(defineProps<IProps>(), {
  src: '',
});
const emit = defineEmits([]);
useControl(props, emit);
const { componentStyle } = useComponentStyles(props);
const { imageSource, handleError } = useImage(props);
</script>
