<template>
  <div v-if="visible" :class="containerClasses" :style="layoutStyle">
    <P_1_C_14 />
    <P_1_C_15 :visible="showHint" />
  </div>
</template>
<script setup lang="ts">
import { useControl } from './P_1_C_13_control';
import { useUI } from './P_1_C_13_inside_UI';
import P_1_C_14 from '../P_1_C_14/P_1_C_14.vue';
import P_1_C_15 from '../P_1_C_15/P_1_C_15.vue';
import { propsDefinition, emitsDefinition } from './P_1_C_13_inside_Obj';
const props = defineProps(propsDefinition);
const emit = defineEmits(emitsDefinition);
const { containerClasses, showHint } = useControl(props);
const { layoutStyle } = useUI();
</script>