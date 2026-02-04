<template>
  <div v-if="visible" :class="containerClasses" :style="layoutStyle">
    <P_1_C_19 />
    <P_1_C_20 :visible="showHint" />
  </div>
</template>
<script setup lang="ts">
import { useControl } from './P_1_C_18_control';
import { useUI } from './P_1_C_18_inside_UI';
import P_1_C_19 from '../P_1_C_19/P_1_C_19.vue';
import P_1_C_20 from '../P_1_C_20/P_1_C_20.vue';
import { propsDefinition, emitsDefinition } from './P_1_C_18_inside_Obj';
const props = defineProps(propsDefinition);
const emit = defineEmits(emitsDefinition);
const { containerClasses, showHint } = useControl(props);
const { layoutStyle } = useUI();
</script>