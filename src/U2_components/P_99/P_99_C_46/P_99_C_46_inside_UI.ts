import { computed, CSSProperties } from 'vue';

import { IProps } from './P_99_C_46_inside_Obj';



export function useComponentStyles(props: IProps) {

  const componentStyle = computed((): CSSProperties => {

    const style: CSSProperties = {

      width: '46px',

      height: '20px',

      lineHeight: '20px',

      color: 'rgba(184,184,184,1)',

      fontSize: '14px',

      textAlign: 'center',

      fontFamily: 'PingFangSC-regular',

      backgroundColor: 'transparent',

      border: 'none',

      padding: 0,

      cursor: 'pointer',

      outline: 'none',

    };



    if (props.disabled) {

      style.cursor = 'not-allowed';

      style.opacity = 0.5;

    }

    

    return style;

  });



  return { componentStyle };

}