import { computed, CSSProperties } from 'vue';

import { IProps } from './P_19_C_9_inside_Obj';



export function shareToFacebook(url: string) {

  if (!url) return;

  const shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`;

  window.open(shareUrl, '_blank', 'noopener,noreferrer');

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