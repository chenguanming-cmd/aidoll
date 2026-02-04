import { defineComponent, h, ref, computed, reactive, watch, nextTick, onMounted, onUpdated, onActivated, provide } from 'vue';
import { LibraryScrollbarProps } from './P_3_C_34_inside_Ul';

// This is a simplified Vue 3 implementation of the Scrollbar component
// based on the provided .vue file, but without external dependencies.

const Scrollbar = defineComponent({
  name: 'Scrollbar',
  props: {
    height: [String, Number],
    maxHeight: [String, Number],
    native: Boolean,
    wrapStyle: [String, Object, Array],
    wrapClass: [String, Array],
    viewClass: [String, Array],
    viewStyle: [String, Array, Object],
    noresize: Boolean,
    tag: { type: String, default: 'div' },
    always: Boolean,
    minSize: { type: Number, default: 20 },
    tabindex: [String, Number],
    id: String,
    role: String,
    ariaLabel: String,
    ariaOrientation: String,
  },
  emits: ['scroll', 'end-reached'],
  setup(props, { emit, slots, expose }) {
    const wrapRef = ref<HTMLDivElement>();

    const wrapStyle = computed(() => {
      const style: Record<string, any> = {};
      if (props.height) style.height = typeof props.height === 'number' ? `${props.height}px` : props.height;
      if (props.maxHeight) style.maxHeight = typeof props.maxHeight === 'number' ? `${props.maxHeight}px` : props.maxHeight;
      return [props.wrapStyle, style];
    });

    const handleScroll = () => {
      if (wrapRef.value) {
        emit('scroll', {
          scrollTop: wrapRef.value.scrollTop,
          scrollLeft: wrapRef.value.scrollLeft,
        });
      }
    };
    
    const setScrollTop = (value: number) => {
      if (wrapRef.value) wrapRef.value.scrollTop = value;
    };

    const setScrollLeft = (value: number) => {
      if (wrapRef.value) wrapRef.value.scrollLeft = value;
    };

    expose({ wrapRef, setScrollTop, setScrollLeft });

    return () =>
      h('div', { class: 'scrollbar' }, [
        h(
          'div',
          {
            ref: wrapRef,
            class: ['scrollbar__wrap', props.wrapClass],
            style: wrapStyle.value,
            tabindex: props.tabindex,
            onScroll: handleScroll,
          },
          [
            h(
              props.tag,
              {
                class: ['scrollbar__view', props.viewClass],
                style: props.viewStyle,
                id: props.id,
                role: props.role,
                'aria-label': props.ariaLabel,
                'aria-orientation': props.ariaOrientation
              },
              slots.default?.()
            ),
          ]
        ),
      ]);
  }
});

export default Scrollbar;

export function useScrollbar(props: LibraryScrollbarProps) {
    const scrollbarRef = ref<InstanceType<typeof Scrollbar> | null>(null);

    const scrollTo = (options: ScrollToOptions | number, y?: number) => {
        if(typeof options === 'number' && typeof y === 'number'){
            scrollbarRef.value?.wrapRef?.scrollTo(options, y);
        } else if (typeof options === 'object') {
            scrollbarRef.value?.wrapRef?.scrollTo(options);
        }
    };

    const setScrollTop = (top: number) => {
        scrollbarRef.value?.setScrollTop(top);
    };

    const setScrollLeft = (left: number) => {
        scrollbarRef.value?.setScrollLeft(left);
    };

    return {
        scrollbarRef,
        scrollTo,
        setScrollTop,
        setScrollLeft,
    };
}