import { defineComponent, h } from 'vue';
import type { PropType } from 'vue';
import { ElImage } from 'element-plus';

export default defineComponent({
  name: 'ImageAdapter',
  props: {
    src: {
      type: String,
      default: '',
    },
    fit: {
      type: String as PropType<'fill' | 'contain' | 'cover' | 'none' | 'scale-down'>,
      default: '',
    },
    alt: {
      type: String,
    },
    lazy: {
      type: Boolean,
      default: false,
    },
    previewSrcList: {
      type: Array as PropType<string[]>,
      default: () => [],
    },
  },
  setup(props, { slots }) {
    return () => h(
      ElImage,
      {
        src: props.src,
        fit: props.fit,
        alt: props.alt,
        lazy: props.lazy,
        previewSrcList: props.previewSrcList,
      } as any,
      slots
    );
  },
});