<template>
  <div :style="ui.containerStyle.value">
    <el-carousel
      height="100%"
      :interval="props.autoPlayDelay"
      arrow="never"
      indicator-position="none"
      :autoplay="true"
      :loop="true"
      @change="onCarouselChange"
      ref="carouselRef"
    >
      <el-carousel-item v-for="item in carouselItems" :key="item.id">
        <img
          :src="item.imageUrl"
          class="carousel-image"
          @pointerdown="onInteract"
          @touchstart.passive="onInteract"
        />
      </el-carousel-item>
    </el-carousel>
  </div>
</template>
<script setup lang="ts">
import { computed } from 'vue';
import { useControl } from './P_1_C_25_control';
import { useUI } from './P_1_C_25_inside_UI';
import { propsDefinition, emitsDefinition } from './P_1_C_25_inside_Obj';
import { useCharactersStore } from '@/U4_stores/characters';
const props = defineProps(propsDefinition);
const emit = defineEmits(emitsDefinition);
const ui = useUI();
const charactersStore = useCharactersStore();
const carouselItems = computed(() => charactersStore.characters);
const { carouselRef, onCarouselChange, onInteract } = useControl({ items: carouselItems }, emit);
</script>
<style scoped>
.el-carousel__item {
  display: flex;
  align-items: center;
  justify-content: center;
}
.carousel-image {
  width: 100%;
  height: 100%;
  max-width: 100%;
  max-height: 100%;
  object-fit: contain;
  touch-action: manipulation;
}
.el-carousel {
  position: absolute;
  width: 100%;
  height: 100%;
  top: 0;
  left: 0;
  z-index: 2;
}
.el-carousel__container {
  height: 100%;
}
</style>
