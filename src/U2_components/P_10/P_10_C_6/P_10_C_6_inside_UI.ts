import { computed, reactive, CSSProperties } from 'vue';

import { IProps } from './P_10_C_6_inside_Obj';



export function useComponentStyles(props: IProps) {

  const componentStyle = computed((): CSSProperties => ({

    position: 'absolute',

    left: '42px', //

    top: '343px', //

    width: '31px', //

    height: '20px', //

    lineHeight: '20px', //

    color: props.active ? 'rgba(210,185,150,1)' : 'rgba(100,100,100,1)', //

    fontSize: '14px', //

    textAlign: 'center', //

    fontFamily: 'PingFangSC-regular', //

    zIndex: 2, //

    cursor: 'pointer',

  }));



  return { componentStyle };

}



export function useComponentData(props: IProps) {

    const textContent = 'Rare'; //

    return { textContent };

}