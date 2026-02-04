import { computed, CSSProperties } from 'vue';

import { IProps } from './P_99_C_45_inside_Obj';



export function useComponentStyles(props: IProps) {

  const componentStyle = computed((): CSSProperties => {

    const style: CSSProperties = {

      width: '304px',

      height: '55px',

      lineHeight: '28px',

      borderRadius: '15px',

      backgroundColor: 'rgba(0,0,0,0.34)',

      color: 'rgba(255,255,255,1)',

      fontSize: '20px',

      textAlign: 'center',

      boxShadow: '0px 0px 20px 0px rgba(255,255,255,1)',

      fontFamily: 'PingFangSC-bold',

      border: 'none',

      cursor: 'pointer',

      outline: 'none',

      display: 'inline-flex',

      justifyContent: 'center',

      alignItems: 'center',

    };



    if (props.color) {

      style.backgroundColor = props.color;

    }



    if (props.disabled || props.loading) {

      style.cursor = 'not-allowed';

      style.opacity = 0.6;

    }

    

    return style;

  });



  return { componentStyle };

}