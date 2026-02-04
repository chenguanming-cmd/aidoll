<template>
  <div :style="containerStyle" class="collection-container">
    <div v-if="props.loading">Loading...</div>
    <div v-else :style="gridStyle">
      <P_9_C_5
        v-for="item in props.items"
        :key="item.characterId"
        :item-data="item"
        :filter-type="props.filterType"
        @card-click="handleChildClick"
      />
    </div>
  </div>
</template>
<script lang="ts" setup>
import type { IProps } from './P_9_C_4_inside_Obj';
import { useControl } from './P_9_C_4_control';
import { useComponentStyles } from './P_9_C_4_inside_UI';
import P_9_C_5 from '../P_9_C_5/P_9_C_5.vue';
const props = defineProps<IProps>();
const emit = defineEmits(['itemClick']);
const { containerStyle, gridStyle } = useComponentStyles(props);
const { handleChildClick } = useControl(props, emit);
</script>
<style scoped>
.collection-container {
  scrollbar-width: none;
  -ms-overflow-style: none;
}
.collection-container::-webkit-scrollbar {
  display: none;
}
</style>