import { computed, CSSProperties } from 'vue';

import { IProps } from './P_16_C_10_inside_Obj';



export function useButton(props: IProps) {

  const isDisabled = computed(() => props.disabled || props.loading);



  const buttonClasses = computed(() => {

    const classes = ['base-button'];

    if (props.type) classes.push(`button--${props.type}`);

    if (props.size) classes.push(`button--${props.size}`);

    if (props.plain) classes.push('is-plain');

    if (props.round) classes.push('is-round');

    if (props.circle) classes.push('is-circle');

    if (isDisabled.value) classes.push('is-disabled');

    if (props.loading) classes.push('is-loading');

    return classes;

  });



  const buttonCustomStyle = computed((): CSSProperties => {

    const style: CSSProperties = {};

    if (props.color) {

      style.backgroundColor = props.color;

      style.borderColor = props.color;

      // In a real implementation, you'd calculate hover/active colors here

    }

    return style;

  });



  return {

    buttonClasses,

    buttonCustomStyle,

    isDisabled,

  };

}