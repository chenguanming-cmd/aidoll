import { computed, CSSProperties } from 'vue';
import { IProps } from './P_0_C_3_inside_Obj';

export function useComponentStyles(props: IProps) {
  const inputStyle = computed((): CSSProperties => {
    const style: CSSProperties = {
      width: '100%',
      height: '46px',
      lineHeight: '21px',
      borderRadius: '10px',
      backgroundColor: 'rgba(0,0,0,1)',
      color: 'rgba(220,220,220,1)',
      fontSize: '12px',
      fontFamily: 'Ubuntu-regular',
      border: `1px solid ${props.isError ? '#FF5C5C' : 'transparent'}`,
      padding: '0 105px 0 15px', // Key: leave space for the button on the right
      outline: 'none',
      zIndex: 1,
    };
    if(props.disabled) {
        style.cursor = 'not-allowed';
        style.opacity = 0.6;
    }
    return style;
  });
  return { inputStyle };
}

export function useInputClasses(props: IProps) {
    const inputClasses = computed(() => {
        const classes = ['p-0-c-3-input'];
        if(props.isError) {
            classes.push('is-error');
        }
        if(props.disabled) {
            classes.push('is-disabled');
        }
        return classes;
    });
    return { inputClasses };
}