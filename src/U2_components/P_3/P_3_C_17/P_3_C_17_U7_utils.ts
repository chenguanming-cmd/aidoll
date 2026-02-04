import { defineComponent, h, computed, ref, watch, reactive } from 'vue';
import type { PropType, CSSProperties } from 'vue';
import { useResizeObserver } from '@vueuse/core';

type RawOption = Record<string, any> | string | number | boolean;

type NormalizedOption = {
  value: string | number | boolean;
  label: string;
  disabled: boolean;
  [key: string]: any;
};

const isObject = (val: unknown): val is Record<any, any> =>
  val !== null && typeof val === 'object';

export default defineComponent({
  name: 'Segmented',
  props: {
    modelValue: [String, Number, Boolean],
    options: {
      type: Array as PropType<RawOption[]>,
      default: () => [],
    },
    direction: {
      type: String as PropType<'horizontal' | 'vertical'>,
      default: 'horizontal',
    },
    block: Boolean,
    props: {
      type: Object as PropType<{
        label: string;
        value: string;
        disabled: string;
      }>,
      default: () => ({ label: 'label', value: 'value', disabled: 'disabled' }),
    },
    disabled: Boolean,
  },
  emits: ['update:modelValue', 'change'],
  setup(props, { emit, slots }) {
    const segmentedRef = ref<HTMLElement | null>(null);
    const state = reactive({
      width: 0,
      height: 0,
      translateX: 0,
      translateY: 0,
      isInit: false,
    });

    const aliasProps = computed(() => ({ ...{ label: 'label', value: 'value', disabled: 'disabled' }, ...props.props }));

    const normalizedOptions = computed<NormalizedOption[]>(() =>
      props.options.map(item =>
        isObject(item)
          ? { ...item, value: item[aliasProps.value.value], label: item[aliasProps.value.label], disabled: item[aliasProps.value.disabled] || false }
          : { value: item, label: String(item), disabled: false }
      )
    );

    const getSelected = (item: NormalizedOption) => props.modelValue === item.value;
    const getDisabled = (item: NormalizedOption) => props.disabled || item.disabled;

    const handleChange = (item: NormalizedOption) => {
      if (getDisabled(item)) return;
      emit('update:modelValue', item.value);
      emit('change', item.value);
    };

    const updateSelect = () => {
      if (!segmentedRef.value) return;
      const selectedItem = segmentedRef.value.querySelector('.segmented-item.is-selected') as HTMLElement | null;
      if (!selectedItem) {
        state.isInit = false;
        return;
      }
      const rect = selectedItem.getBoundingClientRect();
      state.isInit = true;
      if (props.direction === 'vertical') {
        state.height = rect.height;
        state.translateY = selectedItem.offsetTop;
      } else {
        state.width = rect.width;
        state.translateX = selectedItem.offsetLeft;
      }
    };

    watch(() => props.modelValue, () => {
      setTimeout(updateSelect, 0);
    }, { flush: 'post' });

    watch(() => props.options, () => {
      setTimeout(updateSelect, 0);
    }, { deep: true });

    useResizeObserver(segmentedRef, updateSelect);

    const selectedStyle = computed<CSSProperties>(() => ({
      width: props.direction === 'vertical' ? '100%' : `${state.width}px`,
      height: props.direction === 'vertical' ? `${state.height}px` : '100%',
      transform: `translate${props.direction === 'vertical' ? 'Y' : 'X'}(${props.direction === 'vertical' ? state.translateY : state.translateX}px)`,
      display: state.isInit ? 'block' : 'none',
    }));
    
    return () => h('div', { ref: segmentedRef, class: ['segmented', { 'is-block': props.block }, `is-direction-${props.direction}`], role: 'radiogroup' }, [
      h('div', { class: 'segmented-group' }, [
        h('div', { class: 'segmented-slider', style: selectedStyle.value }),
        ...normalizedOptions.value.map(item =>
          h('label', { class: ['segmented-item', { 'is-selected': getSelected(item), 'is-disabled': getDisabled(item) }] }, [
            h('input', { type: 'radio', class: 'segmented-input', checked: getSelected(item), disabled: getDisabled(item), onChange: () => handleChange(item) }),
            h('div', { class: 'segmented-label' }, slots.default ? slots.default({ item }) : item.label)
          ])
        )
      ])
    ]);
  }
});