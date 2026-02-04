import { computed, CSSProperties } from 'vue';

import { IProps } from './P_18_C_5_inside_Obj';



export function useComponentStyles(props: IProps) {

  const wrapperStyle = computed((): CSSProperties => ({

    position: 'absolute',

    left: '20px',

    top: '335px',
	
    width: '350px',

    height: '40px',

    zIndex: 51,

  }));



  const elementStyle = computed((): CSSProperties => ({

    width: '100%',

    height: '100%',

    lineHeight: '20px',

    borderRadius: '3px',

    backgroundColor: 'rgba(255,255,255,0)',

    color: 'rgba(135,135,135,1)',

    fontSize: '14px',

    textAlign: 'center',

    fontFamily: 'PingFangSC-regular',

    border: '1px solid rgba(212,212,212,1)',

    boxSizing: 'border-box',

    resize: 'none',

    paddingTop: '10px',

  }));

  

  return { wrapperStyle, elementStyle };

}



export function useComponentConfig(props: IProps) {

    const placeholder = computed(() => 'Remarks');

    return { placeholder };

}