import { computed, CSSProperties } from 'vue';
import { IProps } from './P_12_C_2_inside_Obj';

export function useComponentStyles(props: IProps) {
  const usernameBoxStyle = computed<CSSProperties>(() => {
    const hasError = !!props.hasError;
    return {
      position: 'absolute',
      left: '45px',
      top: '300px',
      width: '350px',
      height: '50px',
      lineHeight: '50px',
      borderRadius: '3px',
      color: 'rgba(255,255,255,1)',
      fontSize: '14px',
      textAlign: 'center',
      fontFamily: 'PingFangSC-regular',
      // 中文注解：失败时“标红”，否则走默认灰边框
      border: hasError ? '2px solid rgba(239,68,68,1)' : '2px solid rgba(65,65,65,1)',
      backgroundColor: 'transparent',
      boxSizing: 'border-box',
      padding: '0 10px',
      zIndex: 1,
      outline: 'none',
    };
  });

  return { usernameBoxStyle };
}
