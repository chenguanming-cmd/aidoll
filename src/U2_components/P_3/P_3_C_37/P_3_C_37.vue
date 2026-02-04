<template>
  <div
    v-if="isVisible"
    ref="rectangleElement"
    :style="elementStyles.P_3_E_33"
    class="blush-effect-container"
  ></div>
</template>

<script lang="ts" setup>
import { useController } from './P_3_C_37_control';

const { elementStyles, isVisible, rectangleElement } = useController();
</script>

<style scoped>
/* This animation is a placeholder as per A0009.ts */
@keyframes blush {
  0% {
    opacity: 0;
  }
  50% {
    opacity: 1;
  }
  100% {
    opacity: 0;
  }
}

.blush-effect-container {
  animation: blush 2.5s infinite ease-in-out;
}
</style>