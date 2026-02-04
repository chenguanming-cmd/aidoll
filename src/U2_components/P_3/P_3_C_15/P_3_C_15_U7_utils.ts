import { defineComponent, h } from 'vue';
import type { PropType } from 'vue';
import { ElText } from 'element-plus';

export default defineComponent({
  name: 'TextAdapter',
  props: {
    tag: {
      type: String,
      default: 'span',
    },
    type: {
      type: String as PropType<'primary' | 'success' | 'warning' | 'danger' | 'info'>,
    },
    size: {
      type: String as PropType<'large' | 'default' | 'small'>,
    },
    truncated: {
      type: Boolean,
      default: false,
    },
    lineClamp: {
      type: [String, Number],
    }
  },
  setup(props, { slots }) {
    return () => h(
      ElText,
      {
        tag: props.tag,
        type: props.type,
        size: props.size,
        truncated: props.truncated,
        lineClamp: props.lineClamp,
      } as any,
      slots
    );
  },
});