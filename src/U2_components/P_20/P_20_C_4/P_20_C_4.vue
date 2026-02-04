<template>
  <!-- ✅ 增加 data-layer="P03" -->
  <div v-if="visible" class="image-layer" data-layer="P03" :style="dynamicStyle">
    <img :src="src" alt="Background Layer" />
  </div>
</template>
<script setup lang="ts">
import { computed } from 'vue';
const props = defineProps<{
  visible: boolean;
  src: string;
  styleObject: Record<string, any>;
  hasBlur: boolean;
}>();
const dynamicStyle = computed(() => ({
  zIndex: 10,
  filter: props.hasBlur ? 'blur(15px)' : 'none',
  transform: 'scale(1.1)',
  ...props.styleObject,
}));
</script>
<style scoped>
.image-layer {
  position: absolute;
  inset: 0;
  display: flex;
  justify-content: center;
  align-items: center;
  overflow: hidden;
}
img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
</style>
