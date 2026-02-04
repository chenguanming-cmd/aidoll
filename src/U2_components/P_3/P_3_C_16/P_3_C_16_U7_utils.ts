import { defineComponent, h } from 'vue';
import type { PropType, CSSProperties } from 'vue';
import { ElCard } from 'element-plus';

export default defineComponent({
  name: 'CardAdapter',
  props: {
    header: {
      type: String,
      default: '',
    },
    footer: {
      type: String,
      default: '',
    },
    bodyStyle: {
      type: Object as PropType<CSSProperties>,
      default: () => ({}),
    },
    shadow: {
      type: String as PropType<'always' | 'hover' | 'never'>,
      default: 'always',
    },
    headerClass: String,
    bodyClass: String,
    footerClass: String,
  },
  setup(props, { slots }) {
    return () => h(
      ElCard,
      {
        header: props.header,
        footer: props.footer,
        bodyStyle: props.bodyStyle,
        shadow: props.shadow,
        headerClass: props.headerClass,
        bodyClass: props.bodyClass,
        footerClass: props.footerClass,
      } as any,
      slots
    );
  },
});