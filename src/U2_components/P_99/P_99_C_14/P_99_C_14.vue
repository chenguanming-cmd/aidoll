<template>
  <div :style="componentStyle" class="image-container">
    <div v-show="isLoading && !hasError">
      <slot name="placeholder">
        <div class="placeholder-slot"></div>
      </slot>
    </div>
    <div v-show="hasError">
      <slot name="error">
        <div class="error-slot">Error</div>
      </slot>
    </div>
    <img
      v-show="!hasError"
      :src="imageSource"  
      :style="imageStyle"
      @load="handleLoad"
      @error="handleError"
      alt="Asset"
    />
  </div>
</template>
<script lang="ts" setup>
import { computed } from 'vue';
import { IProps, IEmits } from './P_99_C_14_inside_Obj';
import { useControl } from './P_99_C_14_control';
import { useComponentStyles } from './P_99_C_14_inside_UI';
import { useImage } from './P_99_C_14_inside_utils';
import { defaultImageUrl } from './P_99_C_14_U6_assets'; // Import the default image
const props = defineProps<IProps>();
const emit = defineEmits<IEmits>();
// This computed property selects the prop's imageUrl or the default one.
const imageSource = computed(() => {
  return props.imageUrl || defaultImageUrl;
});
useControl(props);
const { componentStyle } = useComponentStyles(props);
// Pass the reactive imageSource to the useImage composable
const { imageStyle, isLoading, hasError, handleLoad, handleError } = useImage(
  { ...props, imageUrl: imageSource.value }, 
  emit
);
</script>
<style scoped>
.image-container {
  display: inline-block;
  overflow: hidden;
}
.image-container img {
  width: 100%;
  height: 100%;
}
.placeholder-slot, .error-slot {
  width: 100%;
  height: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: #f5f7fa;
  color: #c0c4cc;
}
</style>
