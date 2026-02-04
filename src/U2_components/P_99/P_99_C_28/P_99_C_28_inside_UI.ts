import { computed, CSSProperties } from 'vue';

import { IProps } from './P_99_C_28_inside_Obj';



export function useComponentStyles(props: IProps) {

  const inputStyle = computed((): CSSProperties => ({
    flexGrow: 1,
    left: '35px',
    top: '135px',
    height: '35px',
    lineHeight: '35px',
    border: 'none',
    borderRadius:'22px',
    backgroundColor: 'rgba(35,35,35,1)',
    color: 'rgba(255,255,255,1)',
    fontSize: '16px',
textAlign: 'center',
    fontFamily: 'PingFangSC-regular',
    outline: 'none',
    padding: '0 10px',
  }));



  return { inputStyle };

}