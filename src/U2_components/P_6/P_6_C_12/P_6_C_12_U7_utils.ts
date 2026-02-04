import { defineComponent, ref, computed, h, onMounted, nextTick, watch, provide, reactive, onUpdated, onActivated, PropType, CSSProperties, StyleValue } from 'vue';
import { useEventListener, useResizeObserver } from '@vueuse/core';

// This file implements a custom Scrollbar component based on the provided library documentation (CL_50).

export interface IScrollbarProps {
  height?: string | number;
  maxHeight?: string | number;
  native?: boolean;
  wrapStyle?: StyleValue;
  wrapClass?: string;
  viewStyle?: StyleValue;
  viewClass?: string;
  noresize?: boolean;
  tag?: string;
  always?: boolean;
  minSize?: number;
}

export interface IScrollbarExpose {
  wrapRef: HTMLDivElement | undefined;
  update: () => void;
  scrollTo: (options: ScrollToOptions | number, yCoord?: number) => void;
  setScrollTop: (scrollTop: number) => void;
  setScrollLeft: (scrollLeft: number) => void;
  handleScroll: () => void;
}

// Due to complexity, we are defining a component-like structure here as a composable or a full component definition.
// For simplicity, we are exporting a full component definition.

const CustomScrollbar = defineComponent({
  name: 'CustomScrollbar',
  props: {
    height: [String, Number] as PropType<string | number>,
    maxHeight: [String, Number] as PropType<string | number>,
    native: Boolean,
    wrapStyle: [String, Object, Array] as PropType<StyleValue>,
    wrapClass: String,
    viewStyle: [String, Object, Array] as PropType<StyleValue>,
    viewClass: String,
    noresize: Boolean,
    tag: { type: String, default: 'div' },
    always: Boolean,
    minSize: { type: Number, default: 20 }
  },
  emits: ['scroll', 'end-reached'],
  setup(props, { emit, slots, expose }) {
    const wrapRef = ref<HTMLDivElement>();
    const resizeRef = ref<HTMLElement>();

    const wrapStyle = computed<StyleValue>(() => {
      const style: CSSProperties = {
        overflow: 'auto',             // ✅ 保证可以滚动
      };
      if (props.height) style.height = `${props.height}`;
      if (props.maxHeight) style.maxHeight = `${props.maxHeight}`;
      return [props.wrapStyle, style];
    });
    const setScrollTop = (top: number) => {
      if (wrapRef.value) {
        wrapRef.value.scrollTop = top;
      }
    };
     const setScrollLeft = (left: number) => {
      if (wrapRef.value) {
        wrapRef.value.scrollLeft = left;
      }
    };

    const handleScroll = () => {
       if (wrapRef.value) {
         emit('scroll', { scrollTop: wrapRef.value.scrollTop, scrollLeft: wrapRef.value.scrollLeft });
       }
    };

    expose({
      wrapRef,
      setScrollTop,
      setScrollLeft,
      handleScroll,
      // stubs for other exposed methods
      update: () => {},
      scrollTo: () => {},
    });

    return () =>
      h('div', { class: 'custom-scrollbar' }, [
        h(
          'div',
          {
            ref: wrapRef,
            class: ['custom-scrollbar-wrap', props.wrapClass],
            style: wrapStyle.value,
            onScroll: handleScroll,
          },
          [
            h(
              props.tag,
              {
                ref: resizeRef,
                class: ['custom-scrollbar-view', props.viewClass],
                style: props.viewStyle,
              },
              slots.default?.()
            ),
          ]
        ),
      ]);
  },
});

export default CustomScrollbar;