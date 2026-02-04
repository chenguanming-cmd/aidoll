<template>
  <span :class="avatarClass" :style="[sizeStyle, layoutStyle]">
    <img
      v-if="imageUrl && !hasLoadError"
      :src="imageUrl"
      :alt="props.alt"
      :style="fitStyle"
      @error="handleError"
    />
    <div v-else style="width: 100%; height: 100%; background-color: black; border-radius: 50%;"></div>
  </span>
</template>
<script setup lang="ts">
import { useControl } from './P_1_C_9_control';
import { useUI } from './P_1_C_9_inside_UI';
import { propsDefinition, emitsDefinition } from './P_1_C_9_inside_Obj';
const props = defineProps(propsDefinition);
const emit = defineEmits(emitsDefinition);
const { layoutStyle } = useUI();
const {
  imageUrl,
  hasLoadError,
  avatarClass,
  sizeStyle,
  fitStyle,
  handleError
} = useControl(props, emit);
</script>