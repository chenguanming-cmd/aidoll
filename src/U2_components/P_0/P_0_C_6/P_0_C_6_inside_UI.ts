import { computed, CSSProperties } from 'vue';
import { IProps } from './P_0_C_6_inside_Obj';

export function useComponentStyles(props: IProps) {
  const inputStyle = computed((): CSSProperties => {
    const style: CSSProperties = {
      width: '100%',
      height: '47px',
      lineHeight: '18px',
      borderRadius: '10px',
      backgroundColor: 'rgba(0,0,0,1)',
      color: 'rgba(220,220,220,1)',
      fontSize: '12px',
      textAlign: 'left',
      fontFamily: 'Ubuntu-regular',
      border: `1px solid ${props.isError ? '#FF5C5C' : 'transparent'}`,
      padding: '0 105px 0 15px', // Key: Add padding for the overlay button
      outline: 'none',
      zIndex: 1,
    };

    if (props.disabled) {
      style.cursor = 'not-allowed';
      style.opacity = 0.6;
    }

    return style;
  });

  return { inputStyle };
}

export function useInputClasses(props: IProps) {
  const inputClasses = computed(() => {
    const classes = ['p-0-c-6-input'];
    if (props.isError) {
      classes.push('is-error');
    }
    if (props.disabled) {
      classes.push('is-disabled');
    }
    return classes;
  });
  return { inputClasses };
}