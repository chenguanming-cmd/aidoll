<template>
  <div v-if="visible" :style="containerStyle">
    <!-- 占位符和错误信息作为浮层 -->
    <div v-if="isLoading" class="image-overlay">
      <slot name="placeholder">Loading...</slot>
    </div>
    <div v-else-if="hasError" class="image-overlay">
      <slot name="error">Failed to load</slot>
    </div>
    <!-- img标签始终存在于DOM中，加载完成后通过v-show显示 -->
    <img
      :src="src"
      :alt="alt"
      :style="imageStyle"
      v-show="!isLoading && !hasError"
      @load="handleLoad"
      @error="handleError"
      @click="handlePreview"
    />
  </div>
</template>
<script lang="ts" setup>
import { IProps } from './P_4_C_3_inside_Obj';
import { useInternalState } from './P_4_C_3_inside_State';
import { useComponentStyles } from './P_4_C_3_inside_UI';
import { useControl } from './P_4_C_3_control';
const props = withDefaults(defineProps<IProps>(), {
  alt: '反派角色1',
  visible: false,
  fit: 'cover',
  lazy: false,
  previewSrcList: () => [],
  initialIndex: 0,
});
const emit = defineEmits(['load', 'error', 'switch', 'close']);
const { isLoading, hasError, showPreview } = useInternalState(props);
const { handleLoad, handleError, handlePreview } = useControl(props, emit, { isLoading, hasError, showPreview });
const { containerStyle, imageStyle } = useComponentStyles(props);
</script>
<style scoped>
/* 新增的样式，用于将占位符和错误提示变为浮层 */
.image-overlay {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
/*  background-color: rgba(245, 247, 250, 0.8);
  color: #909399; */
  z-index: 1; /* 确保浮层在图片之上 */
}
</style>
