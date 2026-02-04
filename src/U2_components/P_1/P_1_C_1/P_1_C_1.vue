<template>
  <div :class="containerClasses" :style="layoutStyle">
    <P_1_C_2 @click="handleMenuClick" />
    <P_1_C_3 :visible="showHint" />
  </div>
</template>
<script setup lang="ts">
import { useControl } from './P_1_C_1_control';
import { useUI } from './P_1_C_1_inside_UI';
import { propsDefinition, emitsDefinition } from './P_1_C_1_inside_Obj';
import P_1_C_2 from '../P_1_C_2/P_1_C_2.vue';
import P_1_C_3 from '../P_1_C_3/P_1_C_3.vue';
const props = defineProps(propsDefinition);
const emit = defineEmits(emitsDefinition);
const { containerClasses, showHint, handleMenuClick } = useControl(props, emit);
const { layoutStyle } = useUI();
</script>