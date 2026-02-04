import { computed, CSSProperties } from 'vue';

import { IProps } from './P_18_C_6_inside_Obj';



export function useComponentStyles(props: IProps) {

  const elementStyle = computed((): CSSProperties => ({

    position: 'absolute',

    left: '0px',

    top: '395px',

    width: '100%',

    height: '19px',

    lineHeight: '19px',

    color: 'rgba(201,0,0,1)',

    fontSize: '13px',

    textAlign: 'center',

    fontFamily: 'PingFangSC-regular',

    zIndex: 51,

  }));



  return { elementStyle };

}



export function useComponentLogic(props: IProps) {

  const isVisible = computed(() => !!props.message);

  

  const content = computed(() => 'The part with * cannot be empty.');



  return { isVisible, content };

}