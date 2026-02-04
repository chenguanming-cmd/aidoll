import { computed, CSSProperties } from 'vue';

import { IProps } from './P_7_C_12_inside_Obj';



export function useIcon(props: IProps) {

  const iconStyle = computed((): CSSProperties => {

    const style: CSSProperties = {};

    if (props.color) {

      style.color = props.color;

    }

    if (props.size) {

      style.fontSize = typeof props.size === 'number' ? `${props.size}px` : props.size;

    }

    return style;

  });



  return { iconStyle };

}