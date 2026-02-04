import { computed, CSSProperties } from 'vue';

import { IProps } from './P_7_C_4_inside_Obj';



export function useButton(props: IProps) {

  const buttonStyle = computed((): CSSProperties => {

    const style: CSSProperties = {};

    if (props.color) {

      style.backgroundColor = props.color;

    }

    return style;

  });



  const buttonClasses = computed(() => {

    const classes = ['custom-button'];

    if (props.type) {

      classes.push(`custom-button--${props.type}`);

    }

    if (props.size) {

      classes.push(`custom-button--${props.size}`);

    }

    if (props.plain) {

      classes.push('is-plain');

    }

    if (props.round) {

      classes.push('is-round');

    }

    if (props.circle) {

      classes.push('is-circle');

    }

    if (props.disabled) {

      classes.push('is-disabled');

    }

    if (props.loading) {

      classes.push('is-loading');

    }

    if (props.active) {

      classes.push('is-active');

    }

    return classes;

  });



  return { buttonStyle, buttonClasses };

}