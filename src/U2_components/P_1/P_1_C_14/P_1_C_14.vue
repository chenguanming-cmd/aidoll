<template>
  <div 
    :style="layoutStyle" 
    @click="handleClick"
    @mouseenter="handleMouseenter"
    @mouseleave="handleMouseleave"
  >
    <img 
      :src="iconPath" 
      alt="Recharge Button" 
      style="width: 100%; height: 100%; object-fit: contain;"
    >
  </div>
</template>
<script setup lang="ts">
import { useControl } from './P_1_C_14_control';
import { useUI } from './P_1_C_14_inside_UI';
import { propsDefinition, emitsDefinition } from './P_1_C_14_inside_Obj';
const props = defineProps(propsDefinition);
const emit = defineEmits(emitsDefinition);
const { handleClick, iconPath } = useControl(props, emit);
const { layoutStyle, handleMouseenter, handleMouseleave } = useUI();
</script>