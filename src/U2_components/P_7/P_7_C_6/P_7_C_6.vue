<template>
  <div class="story-container">
    <div v-if="loading" class="state-info">Loading...</div>
    <div v-else-if="showEmptyState" class="state-info">{{ emptyStateMessage }}</div>
    <div v-else>
      <div v-if="topItems && topItems.length > 0" class="top-section-wrapper">
        <P_7_C_7 :items="topItems" @cardClick="handleCarouselCardClick"indicator-position="none" />
      </div>
      <div v-if="gridItems && gridItems.length > 0" class="grid-section">
        <P_7_C_16
          v-for="item in gridItems"
          :key="item.id"
          :cardData="item"
          :shake="shakeTargetId === item.id"
          class="story-card-grid"
          @click="handleGridCardClick(item)"
        />
      </div>
    </div>
  </div>
</template>
<script lang="ts" setup>
import P_7_C_7 from '../P_7_C_7/P_7_C_7.vue';
import P_7_C_16 from '../P_7_C_16/P_7_C_16.vue';
interface StoryItem {
  id: string;
  imageUrl: string;
  title: string;
  [key: string]: any;
}
const props = defineProps<{
  topItems?: StoryItem[];
  gridItems?: StoryItem[];
  loading?: boolean;
  showEmptyState?: boolean;
  emptyStateMessage?: string;
  shakeTargetId?: string | null;
}>();
const emit = defineEmits<{
  (e: 'card-click', payload: { cardType: 'top' | 'grid'; data: StoryItem }): void;
}>();
function handleCarouselCardClick(payload: { data: StoryItem }) {
  emit('card-click', { cardType: 'top', data: payload.data });
}
function handleGridCardClick(data: StoryItem) {
  emit('card-click', { cardType: 'grid', data });
}
</script>
<style scoped>
.top-section-wrapper {
  margin-left: 10px;
  width: 310px;
  margin-bottom: 16px;
}
.grid-section {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px 8px;
  padding: 0 8px;
  box-sizing: border-box;
}
.state-info {
  text-align: center;
  color: white;
  padding: 40px;
  font-size: 16px;
}
/* --- Added CSS to hide the scrollbar --- */
.story-container {
  /* For Firefox */
  scrollbar-width: none;
  /* For Internet Explorer and Edge */
  -ms-overflow-style: none;
}
/* For Chrome, Safari, and Opera */
.story-container::-webkit-scrollbar {
  display: none;
}
</style>
