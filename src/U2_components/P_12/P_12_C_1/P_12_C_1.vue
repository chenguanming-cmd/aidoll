<template>
  <div :style="componentStyle" @click="handleClick">
    <img 
      v-if="!hasLoadError"
      :src="finalSrc" 
      alt="User Avatar"
      style="width: 100%; height: 100%; border-radius: 50%; object-fit: cover;"
      @error="handleError"
    />
    <div v-else style="width: 100%; height: 100%; background-color: black; border-radius: 50%;"></div>
  </div>
</template>
<script setup lang="ts">
// [Fix] 导入 propsDefinition 和 emitsDefinition
import { propsDefinition, emitsDefinition } from './P_12_C_1_inside_Obj';
import { useControl } from './P_12_C_1_control';
import { useUI } from './P_12_C_1_inside_UI';
const props = defineProps(propsDefinition);
const emit = defineEmits(emitsDefinition);
const { finalSrc, hasLoadError, handleError, handleClick } = useControl(props, emit);
const { componentStyle } = useUI();
</script>