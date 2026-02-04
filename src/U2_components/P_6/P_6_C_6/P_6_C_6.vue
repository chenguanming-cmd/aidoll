<template>
  <!-- 静态图片，替代原来的文本百分比 -->
  <img :src="iconSrc" :style="imageStyle" alt="heart-icon" />
</template>
<script lang="ts" setup>
// 不再需要 props/emits
import { useUI } from './P_6_C_6_inside_UI';
import { useAssets } from './P_6_C_6_U6_assets';
const { imageStyle } = useUI();
const { iconSrc } = useAssets();
console.log('[P_6_C_6] mounted (static image) src =', iconSrc.value);
</script>
