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
    nativeType: { type: String as PropType<'button' | 'submit' | 'reset'>, default: 'button' },
    color: String,
    tag: { type: [String, Object], default: 'button' },
    style: { type: Object as PropType<CSSProperties>, default: () => ({}) },
  },
  emits: ['click'],
  setup(props, { emit, slots }) {
    const buttonClasses = computed(() => ['button', { 'is-disabled': props.disabled }]);
    const finalStyle = computed(() => ({ ...props.style }));
    
    const handleClick = (evt: MouseEvent) => {
      if (props.loading || props.disabled) return;
      emit('click', evt);
    };
    
    return () => h(
      props.tag,
      {
        class: buttonClasses.value,
        style: finalStyle.value,
        disabled: props.disabled || props.loading,
        type: props.nativeType,
        onClick: handleClick,
      },
      slots.default ? slots.default() : null
    );
  },
});