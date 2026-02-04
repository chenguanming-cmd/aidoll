import { computed } from 'vue';
import { IProps } from './P_4_C_12_inside_Obj';

export function useButton(props: IProps) {
  const buttonClasses = computed(() => [
    'button',
    props.type ? `button--${props.type}` : '',
    props.size ? `button--${props.size}` : '',
    {
      'is-plain': props.plain,
      'is-round': props.round,
      'is-circle': props.circle,
      'is-disabled': props.disabled,
      'is-loading': props.loading,
    },
  ]);

  const tag = computed(() => props.tag || 'button');

  return {
    buttonClasses,
    tag,
  };
}