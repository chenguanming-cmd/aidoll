import { computed, CSSProperties } from 'vue';
import { IProps } from './P_4_C_12_inside_Obj';

export function useComponentStyles(props: IProps) {
  const containerStyle = computed((): CSSProperties => ({
    position: 'absolute',
    left: '45px',
    top: '822px',
    width: '350px',
    height: '55px',
  }));

  const glowStyle = computed((): CSSProperties => ({
    position: 'absolute',
    width: '100%',
    height: '100%',
    borderRadius: '15px',
    background: 'linear-gradient(180deg, rgba(0,0,0,0) 0%,rgba(0,0,0,0) 100%)',
    boxShadow: '0px 0px 20px 0px rgba(0,0,0,1)',
    zIndex: 8,
  }));

  const buttonStyle = computed((): CSSProperties => ({
    position: 'relative',
    width: '100%',
    height: '100%',
    lineHeight: '55px',
    borderRadius: '15px',
    background: 'linear-gradient(180deg, rgba(0,0,0,0) 0%,rgba(0,0,0,0) 100%)',
    color: 'rgba(255,255,255,1)',
    fontSize: '22px',
    textAlign: 'center',
    boxShadow: '0px 0px 20px 0px rgba(251,95,202,0.2)',
    fontFamily: 'PingFangSC-regular',
    zIndex: 9,
    border: 'none',
    cursor: props.disabled ? 'not-allowed' : 'pointer',
    opacity: props.disabled ? 0.6 : 1,
    outline: 'none',
    padding: 0,
  }));

  return {
    containerStyle,
    glowStyle,
    buttonStyle,
  };
}