import { computed, CSSProperties } from 'vue';

import { IProps } from './P_18_C_7_inside_Obj';



export function useComponentStyles(props: IProps) {

  const buttonStyle = computed((): CSSProperties => {

    const style: CSSProperties = {

      position: 'absolute',

    left: '45px',

    top: '435px',

      width: '304px',

      height: '55px',

      lineHeight: '55px',

      borderRadius: '15px',

      backgroundColor: 'rgba(48,48,48,0.34)',

      color: 'rgba(255,255,255,1)',

      fontSize: '20px',

      textAlign: 'center',

      boxShadow: '0px 0px 20px 0px rgba(255,255,255,1)',

      fontFamily: 'PingFangSC-regular',

      zIndex: 51,

      border: 'none',

      cursor: 'pointer',

    };

    if (props.disabled || props.isLoading) {

      style.cursor = 'not-allowed';

      style.opacity = 0.6;

    }

    return style;

  });



  return { buttonStyle };

}



export function useComponentConfig(props: IProps) {

  const buttonText = computed(() => 'Submit');

  return { buttonText };

}