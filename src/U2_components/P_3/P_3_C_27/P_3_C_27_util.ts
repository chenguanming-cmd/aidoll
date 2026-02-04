import { defineComponent, h, computed } from 'vue';
import type { PropType, Component, CSSProperties } from 'vue';

export default defineComponent({
  name: 'Button',
  props: {
    size: {
      type: String as PropType<'large' | 'default' | 'small'>,
    },
    type: {
      type: String as PropType<'default' | 'primary' | 'success' | 'warning' | 'danger' | 'info' | ''>,
      default: '',
    },
    plain: Boolean,
    text: Boolean,
    bg: Boolean,
    link: Boolean,
    round: Boolean,
    circle: Boolean,
    loading: Boolean,
    disabled: Boolean,
    icon: {
      type: [String, Object] as PropType<string | Component>,
    },
    nativeType: {
      type: String as PropType<'button' | 'submit' | 'reset'>,
      default: 'button',
    },
    color: String,
    tag: {
      type: [String, Object] as PropType<string | Component>,
      default: 'button',
    },
    style: {
      type: Object as PropType<CSSProperties>,
      default: () => ({}),
    },
  },
  emits: ['click'],
  setup(props, { emit, slots }) {
    const buttonClasses = computed(() => {
      const base = 'button';
      return [
        base,
        props.type ? `${base}-${props.type}` : '',
        props.size ? `${base}-${props.size}` : '',
        {
          'is-plain': props.plain,
          'is-text': props.text,
          'is-bg': props.bg,
          'is-link': props.link,
          'is-round': props.round,
          'is-circle': props.circle,
          'is-loading': props.loading,
          'is-disabled': props.disabled,
        },
      ];
    });

    const internalStyle = computed(() => {
        if (props.color) {
            return {
                '--button-bg-color': props.color,
                '--button-border-color': props.color,
                '--button-text-color': '#ffffff'
            };
        }
        return {};
    });

    const finalStyle = computed(() => ({
      ...props.style,
      ...internalStyle.value
    }));

    const handleClick = (evt: MouseEvent) => {
      if (props.loading || props.disabled) return;
      emit('click', evt);
    };

    return () =>
      h(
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