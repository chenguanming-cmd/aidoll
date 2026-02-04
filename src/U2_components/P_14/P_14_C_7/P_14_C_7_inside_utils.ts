import { computed, CSSProperties } from 'vue';
import { IProps } from './P_14_C_7_inside_Obj';

export function useButton(props: IProps) {
  const buttonTag = computed(() => props.tag || 'button');
  const disabled = computed(() => props.disabled || props.loading);

  const buttonStyle = computed((): CSSProperties => {
    const style: CSSProperties = {};
    if (props.color) {
      style.backgroundColor = props.color;
    }
    return style;
  });

  const buttonClasses = computed(() => {
    const classes = ['p-14-c-7-button'];
    if (props.type) classes.push(`button-type--${props.type}`);
    if (props.size) classes.push(`button-size--${props.size}`);
    if (props.plain) classes.push('is-plain');
    if (props.round) classes.push('is-round');
    if (props.circle) classes.push('is-circle');
    if (disabled.value) classes.push('is-disabled');
    if (props.loading) classes.push('is-loading');
    return classes;
  });

  return { buttonTag, buttonStyle, buttonClasses, disabled };
}

export function useVisibility(props: IProps) {
  // FID_P14_C7_002: 仅当有链接时可见
  const isVisible = computed(() => !!props.destination && props.destination.trim() !== '');
  return { isVisible };
}