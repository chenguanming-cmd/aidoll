// P_2_C_1.vue
<template>
  <img :src="src" :style="ui.P_2_E_1_style" class="animated-image" @error="handleError" />
</template>
<script setup lang="ts">
import { IProps } from './P_2_C_1_inside_Obj';
import { ui } from './P_2_C_1_inside_UI';
import { useControl } from './P_2_C_1_control';
const props = defineProps<IProps>();
const { handleError } = useControl(props);
</script>
<style>
.animated-image {
  animation: brightness-pulse 3s infinite ease-in-out;
}
@keyframes brightness-pulse {
  0% {
    filter: brightness(0.3);
  }
  50% {
    filter: brightness(0.5);
  }
  100% {
    filter: brightness(0.3);
  }
}
</style>