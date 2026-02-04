import { defineComponent, h } from 'vue';
import type { PropType, StyleValue } from 'vue';

export default defineComponent({
  name: 'Card',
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
      type: [String, Object, Array] as PropType<StyleValue>,
      default: '',
    },
    headerClass: String,
    bodyClass: String,
    footerClass: String,
    shadow: {
      type: String as PropType<'always' | 'hover' | 'never'>,
      default: 'always',
    },
  },
  setup(props, { slots }) {
    const renderHeader = () => {
      if (slots.header || props.header) {
        return h('div', { class: ['card-header', props.headerClass] }, slots.header ? slots.header() : props.header);
      }
      return null;
    };

    const renderBody = () => {
      return h('div', { class: ['card-body', props.bodyClass], style: props.bodyStyle }, slots.default ? slots.default() : null);
    };

    const renderFooter = () => {
      if (slots.footer || props.footer) {
        return h('div', { class: ['card-footer', props.footerClass] }, slots.footer ? slots.footer() : props.footer);
      }
      return null;
    };

    return () =>
      h('div', { class: ['card', `is-${props.shadow}-shadow`] }, [
        renderHeader(),
        renderBody(),
        renderFooter(),
      ]);
  },
});