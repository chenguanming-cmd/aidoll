<template>
  <!-- ✅ 增加 data-layer="P01" -->
  <div v-if="visible" class="image-layer" data-layer="P01" :style="dynamicStyle">
    <img :src="src" :key="src" alt="Foreground Layer" />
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
  zIndex: 30,
  ...props.styleObject,
}));
</script>
<style scoped>
.image-layer {
  position: absolute;
  top: 600px;
  left: 250px;
  width: 80px;
  height: 80px;
  display: flex;
  justify-content: center;
  align-items: center;
  overflow: hidden;
}
img {
  max-width: 80px;
  max-height: 80px;
  object-fit: contain;
}
</style>