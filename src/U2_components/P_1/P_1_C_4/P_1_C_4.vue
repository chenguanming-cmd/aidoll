<template>
  <div class="p-1-c-4-container">
    <P_1_C_5 @click="emit('click')" />
    <P_1_C_6 :visible="props.showHint" />
  </div>
</template>
<script setup lang="ts">
import { ElContainer } from 'element-plus';
import P_1_C_5 from '../P_1_C_5/P_1_C_5.vue';
import P_1_C_6 from '../P_1_C_6/P_1_C_6.vue';
import { useControl } from './P_1_C_4_control';
import { propsDefinition, emitsDefinition } from './P_1_C_4_inside_Obj';
const props = defineProps(propsDefinition);
const emit = defineEmits(emitsDefinition);
const {} = useControl(props, emit);
</script>
<style scoped>
.p-1-c-4-container {
  position: absolute; 
}
</style>