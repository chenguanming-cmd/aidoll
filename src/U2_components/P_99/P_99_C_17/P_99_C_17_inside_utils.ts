import { computed, CSSProperties } from 'vue';

import { IProps } from './P_99_C_17_inside_Obj';



export function useButton(props: IProps) {

  const _disabled = computed(() => props.disabled || props.loading);



  const buttonStyle = computed((): CSSProperties => {

    const style: CSSProperties = {};

    if (props.color) {

      style.backgroundColor = props.color;

      style.borderColor = props.color;

      style.color = '#ffffff';

    }

    return style;

  });



  const buttonClasses = computed(() => {

    const classes: string[] = [];

    if (props.type) {

      classes.push(`btn-${props.type}`);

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

    if (props.loading) {

      classes.push('is-loading');

    }

    if (_disabled.value) {

      classes.push('is-disabled');

    }

    if (props.size) {

        classes.push(`btn-size--${props.size}`);

    }

    return classes;

  });



  return {

    _disabled,

    buttonStyle,

    buttonClasses,

  };

}