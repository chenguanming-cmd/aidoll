<template>
  <div
    ref="containerRef"
    :style="containerStyle"
    @mouseenter="showScrollbar = true"
    @mouseleave="showScrollbar = false"
  >
    <div ref="wrapRef" :style="wrapStyle" @scroll="handleScroll">
      <component :is="props.tag" ref="viewRef" :style="viewStyle">
        <P_11_C_2
          v-for="item in props.items"
          :key="item.id"
          :item-data="item"
          @select="handleSelect"
        />
      </component>
    </div>
    <div v-if="!props.native && barVisible" :style="scrollbarStyle" @mousedown="handleTrackClick">
      <div ref="thumbRef" :style="thumbStyle" @mousedown.stop="handleThumbMouseDown"></div>
    </div>
  </div>
</template>

<script lang="ts" setup>
// 说明：withDefaults 为编译器宏，无需从 vue 显式导入
import { IProps, IEmits } from './P_11_C_1_inside_Obj';
import { useControl } from './P_11_C_1_control';
import { useComponentStyles } from './P_11_C_1_inside_UI';
import { useScrollbar } from './P_11_C_1_inside_utils';
import P_11_C_2 from '../P_11_C_2/P_11_C_2.vue';

const props = withDefaults(defineProps<IProps>(), {
  items: () => [],
  height: '100%',
  maxHeight: '',
  native: false,
  always: false,
  noresize: false,
  tag: 'div',
});
const emit = defineEmits<IEmits>();
const handleSelect = (payload: { itemId: string }) => emit('select', payload);

const { containerStyle, viewStyle } = useComponentStyles(props);
const {
  containerRef,
  wrapRef,
  viewRef,
  thumbRef,
  barVisible,
  showScrollbar,
  wrapStyle,
  scrollbarStyle,
  thumbStyle,
  handleScroll,
  handleTrackClick,
  handleThumbMouseDown,
} = useScrollbar(props, emit);

useControl(props, emit);
</script>
