<template>
  <img :src="imageSource" :style="[componentStyle, imageStyle]" alt="奖励组件图片" />
</template>
<script lang="ts" setup>
import { computed } from 'vue';
import { IProps } from './P_99_C_40_inside_Obj';
import { useControl } from './P_99_C_40_control';
import { useComponentStyles } from './P_99_C_40_inside_UI';
import { useImage } from './P_99_C_40_inside_utils';
import { defaultImageUrl } from './P_99_C_40_U6_assets';
const props = defineProps<IProps>();
// This computed property provides the prop's src, or falls back to the default image.
const imageSource = computed(() => props.src || defaultImageUrl);
useControl(props);
const { componentStyle } = useComponentStyles();
const { imageStyle } = useImage(props);
</script>