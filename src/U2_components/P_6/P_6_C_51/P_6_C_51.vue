<template>
  <div :style="containerStyle">
    <img
      :src="props.imageUrl"
      :style="imageStyle"
      alt="背景图"
    >
  </div>
</template>
<script lang="ts" setup>
import { IProps } from './P_6_C_51_inside_Obj';
import { useComponentStyles } from './P_6_C_51_inside_UI';
const props = withDefaults(defineProps<IProps>(), {
  imageUrl: '/static/images/P_6/P_6_E_45.png',
});
const { containerStyle, imageStyle } = useComponentStyles(props);
</script>
