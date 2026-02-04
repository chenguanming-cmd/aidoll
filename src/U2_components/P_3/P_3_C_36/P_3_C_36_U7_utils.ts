import { defineComponent, h, ref, computed, onMounted } from 'vue';
import { LibraryAlertProps } from './P_3_C_36_inside_Ul';

export const Alert = defineComponent({
  name: 'Alert',
  props: {
    visible: { type: Boolean, default: false },
    title: { type: String, default: '' },
    type: { type: String, default: 'info' },
    closable: { type: Boolean, default: true },
    showAfter: { type: Number, default: 0 },
    hideAfter: { type: Number, default: 0 },
  },
  emits: ['close', 'open'],
  setup(props: LibraryAlertProps, { emit, slots }) {
    const isVisible = ref(false);

    const open = () => {
      isVisible.value = true;
      emit('open');
    };

    const close = () => {
      isVisible.value = false;
      emit('close');
    };

    onMounted(() => {
      if (props.showAfter > 0) {
        setTimeout(open, props.showAfter);
      } else {
        open();
      }

      if (props.hideAfter > 0) {
        setTimeout(close, props.hideAfter);
      }
    });

    return () =>
      isVisible.value
        ? h(
            'div',
            {
              class: `custom-alert alert-${props.type || 'info'}`,
              role: 'alert',
            },
            [
              h('span', {}, props.title),
              props.closable && h('div', { class: 'close-btn', onClick: close }, '×'),
              slots.default ? slots.default() : ''
            ]
          )
        : null;
  }
});

export function useAlert(props: LibraryAlertProps) {
  return {};
}