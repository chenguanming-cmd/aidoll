import { computed, CSSProperties } from 'vue';

import { IProps } from './P_19_C_7_inside_Obj';



export async function copyToClipboard(text: string): Promise<boolean> {

  if (!navigator.clipboard) {

    console.error('Clipboard API not available');

    return false;

  }

  try {

    await navigator.clipboard.writeText(text);

    return true;

  } catch (err) {

    console.error('Failed to copy text: ', err);

    return false;

  }

}



export function useButton(props: IProps) {

  const isDisabled = computed(() => props.disabled || props.loading);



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

    if (isDisabled.value) {

      classes.push('is-disabled');

    }

    return classes;

  });



  const buttonStyle = computed((): CSSProperties => {

    const style: CSSProperties = {};

    if (props.color) {

      style.backgroundColor = props.color;

      style.borderColor = props.color;

      style.color = '#ffffff';

    }

    return style;

  });



  return {

    buttonClasses,

    buttonStyle,

    isDisabled,

  };

}