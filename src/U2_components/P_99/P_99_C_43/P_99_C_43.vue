<template>
  <div :style="componentStyle">
    <img
      :src="imageSource"
      :style="imageStyle"
      alt="普通事件图片"
      @load="handleLoad"
      @error="handleError"
    />
  </div>
</template>
<script lang="ts" setup>
import { computed } from 'vue';
import { IProps, IEmits } from './P_99_C_43_inside_Obj';
import { useControl } from './P_99_C_43_control';
import { useComponentStyles } from './P_99_C_43_inside_UI';
import { useImageBehavior } from './P_99_C_43_inside_utils';
// Import the default image asset
import { defaultImageUrl } from './P_99_C_43_U6_assets';
const props = defineProps<IProps>();
const emit = defineEmits<IEmits>();
// This computed property provides the prop's imageUrl, or falls back to the default one.
const imageSource = computed(() => props.imageUrl || defaultImageUrl);
useControl(props, emit);
const { componentStyle } = useComponentStyles();
const { imageStyle, handleLoad, handleError } = useImageBehavior(props, emit);
</script>