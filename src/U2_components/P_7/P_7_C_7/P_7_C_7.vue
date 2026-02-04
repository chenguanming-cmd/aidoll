<template>
  <div :style="componentStyle" class="carousel-container">
    <template v-if="props.items && props.items.length > 0">
      <div class="carousel-wrapper" :style="{ transform: `translateX(-${activeIndex * 100}%)` }">
        <div
          v-for="(item, index) in props.items"
          :key="item.id || index"
          class="carousel-slide"
          @click="handleCardClick(item)"
        >
          <P_7_C_16 :cardData="item" width="100%" height="100%" />
        </div>
      </div>
      <button v-if="arrow !== 'never'" @click="prev" class="carousel-arrow prev">&lt;</button>
      <button v-if="arrow !== 'never'" @click="next" class="carousel-arrow next">&gt;</button>
      <div v-if="indicatorPosition !== 'none'" class="carousel-indicators">
        <span
          v-for="(item, index) in props.items"
          :key="index"
          :class="{ active: index === activeIndex }"
          @click="setActiveItem(index)"
        ></span>
      </div>
    </template>
    <div v-else class="carousel-empty-state">
      </div>
  </div>
</template>
<script lang="ts" setup>
import { IProps } from './P_7_C_7_inside_Obj'
import { useControl } from './P_7_C_7_control'
import { useComponentStyles } from './P_7_C_7_inside_UI'
import { useCarousel } from './P_7_C_7_inside_utils'
// ✅ MODIFICATION: Import the standard card component
import P_7_C_16 from '../P_7_C_16/P_7_C_16.vue'
// ✅ MODIFICATION: Removed unused imports for P_7_C_8, P_7_C_9, etc.
const props = defineProps<IProps>()
const emit = defineEmits(['cardClick', 'change'])
const { handleCardClick } = useControl(props, emit)
const { componentStyle } = useComponentStyles(props)
const { activeIndex, arrow, indicatorPosition, next, prev, setActiveItem } = useCarousel(props, emit)
</script>
<style scoped>
.carousel-container { overflow: hidden; position: relative; }
.carousel-wrapper { display: flex; transition: transform 0.5s ease; height: 100%; }
.carousel-slide { flex: 0 0 100%; width: 100%; position: relative; cursor: pointer; }
.carousel-arrow { position: absolute; top: 50%; transform: translateY(-50%); background-color: rgba(0,0,0,0.5); color: white; border: none; padding: 10px; cursor: pointer; z-index: 10; }
/* ✅ MODIFICATION: Adjusted arrow positions for a cleaner, more centered look */
.carousel-arrow.prev { left: 15px; }
.carousel-arrow.next { right: 15px; }
.carousel-indicators { position: absolute; bottom: 10px; left: 50%; transform: translateX(-50%); display: flex; z-index: 10; }
.carousel-indicators span { width: 10px; height: 10px; border-radius: 50%; background-color: #ccc; margin: 0 5px; cursor: pointer; }
.carousel-indicators span.active { background-color: #fff; }
.carousel-empty-state {
  width: 100%;
  height: 100%;
  background-color: #000000;
  display: flex;
  justify-content: center;
  align-items: center;
  color: #555;
}
</style>