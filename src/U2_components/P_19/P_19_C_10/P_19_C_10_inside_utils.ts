import { computed, CSSProperties, Ref } from 'vue';

import { IProps } from './P_19_C_10_inside_Obj';



export function useButton(props: IProps) {

  const _disabled = computed(() => props.disabled || props.loading);



  const buttonClasses = computed(() => {

    const classes = ['btn'];

    if (props.type) {

      classes.push(`btn--${props.type}`);

    }

    if (props.size) {

      classes.push(`btn--${props.size}`);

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

    if (_disabled.value) {

      classes.push('is-disabled');

    }

    if (props.loading) {

      classes.push('is-loading');

    }

    return classes;

  });



  const buttonStyle = computed((): CSSProperties => {

    const style: CSSProperties = {};

    if (props.color) {

      style.backgroundColor = props.color;

      style.borderColor = props.color;

      style.color = '#ffffff'; // A default text color for custom backgrounds

    }

    return style;

  });



  return {

    buttonClasses,

    buttonStyle,

    isDisabled: _disabled,

  };

}



export function useButtonCustomStyle(color: Ref<string | undefined>) {

    const style = computed(() => {

        const customStyle: CSSProperties = {};

        if (color.value) {

            customStyle.backgroundColor = color.value;

            customStyle.borderColor = color.value;

            // Hover and active effects would typically be handled via CSS variables or more complex logic

        }

        return customStyle;

    });

    return { style };

}