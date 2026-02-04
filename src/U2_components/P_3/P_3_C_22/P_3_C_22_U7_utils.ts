import { defineComponent, h } from 'vue';
import type { PropType } from 'vue';

export default defineComponent({
  name: 'Text',
  props: {
    type: {
      type: String as PropType<'primary' | 'success' | 'info' | 'warning' | 'danger' | ''>,
      default: '',
    },
    size: {
      type: String as PropType<'large' | 'default' | 'small' | ''>,
      default: '',
    },
    truncated: {
      type: Boolean,
      default: false,
    },
    lineClamp: {
      type: [String, Number],
    },
    tag: {
      type: String,
      default: 'span',
    },
  },
  setup(props, { slots }) {
    const textClasses = () => {
        const classes = ['text-component'];
        if (props.type) {
            classes.push(`text-${props.type}`);
        }
        if (props.size) {
            classes.push(`text-size-${props.size}`);
        }
        if (props.truncated) {
            classes.push('is-truncated');
        }
        if (props.lineClamp) {
            classes.push('is-line-clamp');
        }
        return classes;
    };

    const textStyles = () => {
        if (props.lineClamp) {
            return {
                '-webkit-line-clamp': props.lineClamp,
                'display': '-webkit-box',
                '-webkit-box-orient': 'vertical',
                'overflow': 'hidden',
                'text-overflow': 'ellipsis',
            };
        }
        return {};
    };

    return () => h(props.tag, {
        class: textClasses(),
        style: textStyles()
    }, slots.default ? slots.default() : null);
  },
});