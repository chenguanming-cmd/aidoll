<template>
  <div :style="containerStyle">
    <img
      :src="imageSource"
      :style="imageStyle"
      alt="解锁提示窗口图片"
      @load="handleLoad"
      @error="handleError"
    />
  </div>
</template>
<script lang="ts" setup>
import { computed } from 'vue';
import { IProps } from './P_99_C_23_inside_Obj';
import { useControl } from './P_99_C_23_control';
import { useComponentStyles } from './P_99_C_23_inside_UI';
import { useImageState } from './P_99_C_23_inside_State';
import { useImageLogic } from './P_99_C_23_inside_utils';
import { defaultImageUrl } from './P_99_C_23_U6_assets';
const props = defineProps<IProps>();
const state = useImageState();
const imageSource = computed(() => {
  // Use the provided imageUrl, or fall back to the default image.
  return props.imageUrl || defaultImageUrl;
});
const { containerStyle, imageStyle } = useComponentStyles(props);
const { handleLoad, handleError } = useImageLogic(state);
useControl(props);
</script>