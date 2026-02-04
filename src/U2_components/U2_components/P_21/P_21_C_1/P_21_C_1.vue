<template>
  <div class="image-container" :style="vfxStyle" :class="{ blurred: isBlurActive }">
    <P_21_C_2 :imagePath="imagePath" />
    <P_21_C_3 />
    <P_21_C_5 :spots="mask?.spots || []" :isRevealed="isImageRevealed" />
  </div>
</template>
<script lang="ts" setup>
import { computed } from 'vue';
import { storeToRefs } from 'pinia';
import { useGameStore } from '@/U4_stores/S_108';
import P_21_C_2 from '../P_21_C_2/P_21_C_2.vue';
import P_21_C_3 from '../P_21_C_3/P_21_C_3.vue';
import P_21_C_5 from '../P_21_C_5/P_21_C_5.vue';
const HITS_TO_REVEAL_IMAGE = 3;
const gameStore = useGameStore();
const { imagePath, transformStyle: vfxStyle, isBlurActive, mask } = storeToRefs(gameStore);
const isImageRevealed = computed(() => (mask.value?.clearedCount || 0) >= HITS_TO_REVEAL_IMAGE);
</script>
<style scoped>
.image-container {
  position: absolute;
  width: 100%;
  height: 100%;
  transition: transform 0.05s linear, filter 0.5s ease-out;
  z-index: 0;
}
.image-container.blurred {
  filter: blur(8px);
}
</style>
