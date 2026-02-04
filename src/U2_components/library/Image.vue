<template>
  <img 
    :src="src" 
    :alt="alt" 
    @load="onLoad" 
    @error="onError" 
    :style="fitStyle"
  />
</template>
<script lang="ts" setup>
import { computed, CSSProperties } from 'vue';
type Fit = 'fill' | 'contain' | 'cover' | 'none' | 'scale-down';
const props = defineProps<{
  src?: string;
  alt?: string;
  fit?: Fit;
}>();
const emit = defineEmits(['load', 'error']);
const fitStyle = computed((): CSSProperties => ({
  objectFit: props.fit || 'fill',
}));
const onLoad = (e: Event) => {
  emit('load', e);
};
const onError = (e: Event) => {
  emit('error', e);
};
</script>