import { computed, CSSProperties } from 'vue';

import { IProps } from './P_16_C_5_inside_Obj';

import { useComponentStyles } from './P_16_C_5_inside_UI';



export function useText(props: IProps) {

  const { baseStyle, defaultTextStyle, selectedTextStyle } = useComponentStyles();



  const tag = computed(() => props.tag || 'span');



  const textStyle = computed((): CSSProperties => {

    const dynamicStyle = props.isSelected ? selectedTextStyle : {};

    

    const finalStyle: CSSProperties = {

      ...baseStyle,

      ...defaultTextStyle,

      ...dynamicStyle

    };



    if (props.lineClamp) {

      finalStyle.display = '-webkit-box';

      finalStyle.webkitBoxOrient = 'vertical';

      finalStyle.webkitLineClamp = props.lineClamp;

      finalStyle.overflow = 'hidden';

      finalStyle.textOverflow = 'ellipsis';

    }

    

    return finalStyle;

  });



  const textClasses = computed(() => {

    const classes = ['base-text'];

    if (props.type) classes.push(`text--${props.type}`);

    if (props.size) classes.push(`text--${props.size}`);

    if (props.truncated) classes.push('is-truncated');

    return classes;

  });



  return { tag, textStyle, textClasses };

}