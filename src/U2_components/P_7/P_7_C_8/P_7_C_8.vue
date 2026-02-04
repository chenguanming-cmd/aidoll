<template>
  <div :style="containerStyle" class="image-container">
    <div v-if="isLoading">
      <slot name="placeholder">
        <div class="image-placeholder">Loading...</div>
      </slot>
    </div>
    <div v-else-if="hasError">
      <slot name="error">
        <div class="image-error">Failed to load</div>
      </slot>
    </div>
    <img
      v-else
      :src="actualSrc"
      :alt="props.alt"
      :style="imageStyle"
      @load="handleLoad"
      @error="handleError"
      @click="openPreview"
      ref="imageRef"
    />
    <div v-if="isPreviewVisible" class="image-preview-overlay" @click="closePreview">
      <span class="close-btn">&times;</span>
      <img :src="props.previewSrcList[previewIndex]" class="preview-image" />
      <button v-if="props.previewSrcList.length > 1" class="prev-btn" @click.stop="switchPreview(-1)">&lt;</button>
      <button v-if="props.previewSrcList.length > 1" class="next-btn" @click.stop="switchPreview(1)">&gt;</button>
    </div>
  </div>
</template>
<script lang="ts" setup>
import { IProps } from './P_7_C_8_inside_Obj';
import { useControl } from './P_7_C_8_control';
import { useComponentStyles } from './P_7_C_8_inside_UI';
import { useImage } from './P_7_C_8_inside_utils';
const props = defineProps<IProps>();
const emit = defineEmits(['load', 'error', 'switch', 'close']);
const { 
  isLoading, 
  hasError,
  isPreviewVisible,
  previewIndex,
  imageRef,
  actualSrc,
  handleLoad,
  handleError,
  openPreview,
  closePreview,
  switchPreview
} = useImage(props, emit);
const { containerStyle, imageStyle } = useComponentStyles(props);
useControl(props, emit, { handleLoad, handleError });
defineExpose({
  showPreview: openPreview
});
</script>
<style scoped>
.image-container {
  display: inline-block;
  position: relative;
}
.image-placeholder, .image-error {
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100%;
  height: 100%;
  background-color: #f5f7fa;
  color: #c0c4cc;
}
.image-preview-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.7);
  display: flex;
  align-items: center;
  justify-content: center;
}
.preview-image {
  max-width: 90%;
  max-height: 90%;
}
.close-btn {
  position: absolute;
  top: 20px;
  right: 20px;
  font-size: 24px;
  color: #fff;
  cursor: pointer;
}
.prev-btn, .next-btn {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  background-color: rgba(255, 255, 255, 0.3);
  border: none;
  color: #fff;
  font-size: 24px;
  padding: 8px 12px;
  cursor: pointer;
}
.prev-btn { left: 20px; }
.next-btn { right: 20px; }
</style>
