<template>
  <div ref="containerRef" :style="containerStyle" class="scrollbar-container">
    <div
      ref="wrapRef"
      :style="wrapStyle"
      :class="{ 'native-scrollbar': props.native }"
      class="scrollbar-wrap"
      @scroll="handleScroll"
    >
      <component :is="props.tag || 'div'" ref="contentRef" class="scrollbar-content">
        <slot></slot>
      </component>
    </div>
    <div v-if="!props.native && thumbHeight < 100" class="scrollbar-track">
      <div
        class="scrollbar-thumb"
        :style="thumbStyle"
        @mousedown="handleThumbMouseDown"
      ></div>
    </div>
  </div>
</template>
<script lang="ts" setup>
// Note: 'defineProps' and 'defineEmits' are compiler macros in modern Vue versions
// and no longer need to be explicitly imported.
import { IProps } from './P_7_C_1_inside_Obj';
import { useControl } from './P_7_C_1_control';
import { useComponentStyles } from './P_7_C_1_inside_UI';
const props = defineProps<IProps>();
const emit = defineEmits(['scroll', 'end-reached']);
const { containerStyle, wrapStyle, thumbStyle } = useComponentStyles(props);
const { 
  containerRef, 
  wrapRef, 
  contentRef,
  thumbHeight,
  handleScroll, 
  handleThumbMouseDown,
  scrollTo,
  setScrollTop,
  setScrollLeft,
  update
} = useControl(props, emit);
defineExpose({
  scrollTo,
  setScrollTop,
  setScrollLeft,
  update,
  wrapRef,
});
</script>