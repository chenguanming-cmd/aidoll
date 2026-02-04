<template>
  <div class="image-container" :style="vfxStyle" :class="{ blurred: isBlurActive }">
    <P_21_C_2 :imagePath="imagePath" />
    <P_21_C_3 />
    <P_21_C_5 :clearedCount="mask?.clearedCount || 0" :isRevealed="isImageRevealed" />
  </div>
</template>

<script lang="ts" setup>
import { computed } from 'vue';
import { storeToRefs } from 'pinia';
import { useGameStore } from '@/U4_stores/S_108';
import P_21_C_2 from '../P_21_C_2/P_21_C_2.vue';
import P_21_C_3 from '../P_21_C_3/P_21_C_3.vue';
import P_21_C_5 from '../P_21_C_5/P_21_C_5.vue';

// 🔴 修改点：改为 4，匹配 4 张遮罩图
const HITS_TO_REVEAL_IMAGE = 4; 

const gameStore = useGameStore();
const { imagePath, transformStyle: vfxStyle, isBlurActive, mask } = storeToRefs(gameStore);

const isImageRevealed = computed(() => (mask.value?.clearedCount || 0) >= HITS_TO_REVEAL_IMAGE);
</script>

<style scoped>
.image-container {
  position: absolute;
  top: 0; left: 0; width: 100%; height: 100%;
  overflow: hidden;
  z-index: 0; 
}
.blurred {
  filter: blur(5px);
  transition: filter 0.3s ease;
}
</style>