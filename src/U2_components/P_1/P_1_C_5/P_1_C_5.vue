<template>
 <div
   :style="ui.style.value"
   :class="{ 'p-1-c-5-disabled': props.disabled }"
   class="p-1-c-5-container"
   @click="handleClick"
 >
   <img :src="ui.imageUrl.value" alt="Chat Icon" style="width: 100%; height: 100%; object-fit: contain;">
 </div>
</template>
<script setup lang="ts">
import { useControl } from './P_1_C_5_control';
import { useUI } from './P_1_C_5_inside_UI';
import { propsDefinition, emitsDefinition } from './P_1_C_5_inside_Obj';
const props = defineProps(propsDefinition);
const emit = defineEmits(emitsDefinition);
const ui = useUI(props);
const { handleClick } = useControl(props, emit);
</script>
<style scoped>
.p-1-c-5-container {
 display: flex;
 align-items: center;
 justify-content: center;
 border-radius: 50%;
 transition: opacity 0.3s;
 overflow: hidden; 
}
.p-1-c-5-disabled {
 opacity: 0.5;
 cursor: not-allowed;
}
</style>