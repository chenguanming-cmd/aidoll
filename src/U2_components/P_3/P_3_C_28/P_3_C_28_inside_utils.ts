import { defineComponent, h, computed } from 'vue';
import type { PropType, Component, CSSProperties } from 'vue';

export default defineComponent({
  name: 'Button',
  props: {
    size: String as PropType<'large' | 'default' | 'small'>,
    type: { type: String, default: '' },
    plain: Boolean,
    text: Boolean,
    bg: Boolean,
    link: Boolean,
    round: Boolean,
    circle: Boolean,
    loading: Boolean,
    disabled: Boolean,
    icon: [String, Object],
    nativeType: { type: String, default: 'button' },
    color: String,
    tag: { type: [String, Object], default: 'button' },
    style: { type: Object as PropType<CSSProperties>, default: () => ({}) },
  },
  emits: ['click'],
  setup(props, { emit, slots }) {
    return () => h('button', {
        class: 'button',
        style: props.style,
        disabled: props.disabled || props.loading,
        onClick: (e: MouseEvent) => !props.disabled && !props.loading && emit('click', e)
      }, slots.default ? slots.default() : null);
  },
});