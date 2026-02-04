import { computed, CSSProperties } from 'vue';

import { IProps } from './P_11_C_12_inside_Obj';



export function useButton(props: IProps) {

  const buttonStyle = computed((): CSSProperties => {

    const style: CSSProperties = {

      cursor: 'pointer',

    };

    if (props.disabled) {

      style.cursor = 'not-allowed';

      style.opacity = 0.5;

    }

    return style;

  });



  return {

    buttonStyle,

  };

}