import { computed, CSSProperties } from 'vue';
import { IProps } from './P_5_C_5_inside_Obj';

export function useButton(props: IProps) {
  const tag = computed(() => props.tag || 'button');
  const isDisabled = computed(() => props.disabled || props.loading);

  const buttonStyle = computed((): CSSProperties => {
    const style: CSSProperties = {
      // Base styles from YAML
      lineHeight: '66px', // Note: YAML has 31px, but height is 66px. Using height for vertical centering.
      borderRadius: '15px',
      backgroundColor: 'rgba(0,0,0,0.3)',
      color: 'rgba(145,145,145,1)',
      fontSize: '22px',
      textAlign: 'center',
      boxShadow: '0px 0px 20px 0px rgba(120,120,120,1)',
      fontFamily: 'PingFangSC-regular',
      border: 'none',
      cursor: isDisabled.value ? 'not-allowed' : 'pointer',
      outline: 'none',
    };

    if (props.color) {
      style.backgroundColor = props.color;
    }
    
    if (isDisabled.value) {
      style.opacity = 0.6;
    }

    return style;
  });

  const buttonClasses = computed(() => {
    const classes = ['p-5-c-5-button'];
    if (props.type) classes.push(`type--${props.type}`);
    if (props.size) classes.push(`size--${props.size}`);
    if (props.plain) classes.push('is-plain');
    if (props.round) classes.push('is-round');
    if (props.circle) classes.push('is-circle');
    if (props.loading) classes.push('is-loading');
    if (isDisabled.value) classes.push('is-disabled');
    return classes;
  });

  return { tag, buttonStyle, buttonClasses, isDisabled };
}