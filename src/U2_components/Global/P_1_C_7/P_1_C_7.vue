<template>
  <div :id="uiElement.id" :style="uiElement.style">
    {{ formattedCount }}
  </div>
</template>
<script setup lang="ts">
import { useControl } from './P_1_C_7_control';
import { useUI } from './P_1_C_7_inside_UI';
import { propsDefinition, emitsDefinition } from './P_1_C_7_inside_Obj';
// const props = defineProps(propsDefinition);
// const emit = defineEmits(emitsDefinition);
const { formattedCount } = useControl();
const { uiElement } = useUI();
</script>