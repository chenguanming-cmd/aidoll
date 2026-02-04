import { computed, CSSProperties } from 'vue';

import { IProps } from './P_9_C_1_inside_Obj';



export function useTextButton(props: IProps) {

  const buttonTextStyle = computed((): CSSProperties => {

    const style: CSSProperties = {

      lineHeight: '20px',

      fontSize: '14px',

      textAlign: 'center',

      fontFamily: 'PingFangSC-regular',

      transition: 'color 0.3s, font-weight 0.3s',

    };



    if (props.active) {

      style.color = 'rgba(184,184,184,1)';

      style.fontWeight = 'bold';

    } else {

      style.color = 'rgba(100,100,100,1)';

      style.fontWeight = 'normal';

    }

    

    return style;

  });



  return { buttonTextStyle };

}