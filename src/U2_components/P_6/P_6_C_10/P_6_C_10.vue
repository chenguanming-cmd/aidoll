<template>
  <img :src="src" :style="imageStyle" alt="礼物icon" />
</template>
<script lang="ts" setup>
import { useUI } from './P_6_C_10_inside_UI';
import { useAssets } from './P_6_C_10_U6_assets';
const { imageStyle } = useUI();
const { src } = useAssets();
</script>
