<template>
  <!-- ✅ 增加 data-layer="P02" -->
  <div v-if="visible" class="image-layer" data-layer="P02" :style="dynamicStyle">
    <img :src="src" alt="Middle Layer" />
  </div>
</template>
<script setup lang="ts">
import { computed } from 'vue';
const props = defineProps<{
  visible: boolean;
  src: string;
  styleObject: Record<string, any>;
}>();
const dynamicStyle = computed(() => ({
  zIndex: 20,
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
  max-width: 100%;
  max-height: 100%;
  object-fit: contain;
}
</style>
