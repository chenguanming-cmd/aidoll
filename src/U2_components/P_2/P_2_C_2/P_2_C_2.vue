<template>
  <div :style="ui.containerStyle">
    <div :style="progressBarStyle"></div>
  </div>
</template>
<script setup lang="ts">
import { computed } from 'vue';
import { ui } from './P_2_C_2_inside_UI'; 
// Define the component's props
const props = defineProps<{ percentage: number }>();
const progressBarStyle = computed(() => ({
  ...ui.progressStyle, // Spread the imported base styles
  width: `${props.percentage}%`, // Add the dynamic width
}));
</script>