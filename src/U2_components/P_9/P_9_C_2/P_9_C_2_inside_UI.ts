import { computed, reactive, CSSProperties } from 'vue';

import { IProps } from './P_9_C_2_inside_Obj';



export function useComponentStyles(props: IProps) {

  const layoutStyle = reactive<CSSProperties>({

    position: 'absolute',

    left: '40px',

    top: '273px',

    width: '35px',

    height: '20px',

    zIndex: 2,

    cursor: 'pointer',

    display: 'flex',

    alignItems: 'center',

    justifyContent: 'center',

  });



  const textStyle = computed((): CSSProperties => ({

    lineHeight: '20px',

    fontSize: '14px',

    textAlign: 'center',

    fontFamily: 'PingFangSC-regular',

    color: props.active ? 'rgba(184,184,184,1)' : 'rgba(100,100,100,1)',

    fontWeight: props.active ? 'bold' : 'normal',

  }));



  return { layoutStyle, textStyle };

}