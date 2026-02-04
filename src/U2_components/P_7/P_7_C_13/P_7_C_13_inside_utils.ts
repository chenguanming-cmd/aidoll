import { computed, CSSProperties } from 'vue';

import { IProps } from './P_7_C_13_inside_Obj';



export function useTag(props: IProps) {

  const tagStyle = computed((): CSSProperties => {

    const style: CSSProperties = {};

    if (props.color) {

      style.backgroundColor = props.color;

    }

    return style;

  });



  const tagClasses = computed(() => {

    const classes = ['custom-tag'];

    if (props.type) {

      classes.push(`custom-tag--${props.type}`);

    }

    if (props.size) {

      classes.push(`custom-tag--${props.size}`);

    }

    if (props.effect) {

      classes.push(`is-effect-${props.effect}`);

    }

    if (props.round) {

      classes.push('is-round');

    }

    if (props.checked) {

      classes.push('is-checked');

    }

    return classes;

  });



  return {

    tagStyle,

    tagClasses,

  };

}