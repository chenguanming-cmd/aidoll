<template>
  <sup v-if="visible" :class="badgeClasses" :style="badgeStyle">
  </sup>
</template>
<script setup lang="ts">
import { useControl } from './P_1_C_15_control';
import { useUI } from './P_1_C_15_inside_UI';
import { propsDefinition, emitsDefinition } from './P_1_C_15_inside_Obj';
const props = defineProps(propsDefinition);
const emit = defineEmits(emitsDefinition);
const { badgeClasses } = useControl(props);
const { badgeStyle } = useUI();
</script>