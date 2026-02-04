<template>
  <div :style="containerStyle" class="grid-container">
    <div v-if="props.loading" class="loading-state">
      Loading...
    </div>
    <div v-else :style="gridStyle">
      <P_10_C_10
        v-for="item in props.items"
        :key="item.id"
        :item-data="item"
        :context-type="props.contextType"
        @click="handleItemClick(item)"
      />
    </div>
  </div>
</template>
<script lang="ts" setup>
import { IProps, IEmits } from './P_10_C_9_inside_Obj';
import { useControl } from './P_10_C_9_control';
import { useComponentStyles } from './P_10_C_9_inside_UI';
import P_10_C_10 from '../P_10_C_10/P_10_C_10.vue';
const props = withDefaults(defineProps<IProps>(), {
  items: () => [],
  loading: false,
  contextType: 'Card',
});
const emit = defineEmits<IEmits>();
const { containerStyle, gridStyle } = useComponentStyles(props);
const { handleItemClick } = useControl(props, emit);
</script>
<style scoped>
.loading-state {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100%;
  font-size: 1.2em;
  color: #888;
}
/* --- Added CSS to hide the scrollbar --- */
.grid-container {
  /* For Firefox */
  scrollbar-width: none;
  /* For Internet Explorer and Edge */
  -ms-overflow-style: none;
}
/* For Chrome, Safari, and other WebKit browsers */
.grid-container::-webkit-scrollbar {
  display: none;
}
</style>
