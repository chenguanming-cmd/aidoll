<template>
  <div :style="containerStyle">
    <img
      v-if="props.imageUrl && !hasError"
      :src="props.imageUrl"
      :style="imageStyle"
      @load="handleLoad"
      @error="handleError"
    />
    <div v-else :style="imageStyle" class="placeholder">
      <slot name="error" />
    </div>
  </div>
</template>
<script lang="ts" setup>
// ... script部分无需修改 ...
import { IProps } from './P_9_C_6_inside_Obj';
import { useControl } from './P_9_C_6_control';
import { useComponentStyles } from './P_9_C_6_inside_UI';
import { useImageState } from './P_9_C_6_inside_State';
const props = defineProps<IProps>();
const emit = defineEmits(['load', 'error']);
const { hasError, isLoading } = useImageState();
const { handleLoad, handleError } = useControl(props, emit, { isLoading, hasError });
const { containerStyle, imageStyle } = useComponentStyles(props);
</script>
<style scoped>
/* **修改**: 占位符样式改为需求中的黑色背景 */
.placeholder {
  width: 100%;
  height: 100%;
  background-color: #000000;
}
</style>