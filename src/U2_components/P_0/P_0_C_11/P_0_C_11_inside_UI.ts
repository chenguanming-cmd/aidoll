import { computed, CSSProperties } from 'vue';
import { IProps } from './P_0_C_11_inside_Obj';

export function useComponentStyles(props: IProps) {
  const buttonStyle = computed((): CSSProperties => ({
    // 移除了 position, left, top 属性
    width: '100%', // 宽度设置为100%，以填充父容器
    height: '44px',
    backgroundColor: 'rgba(255,255,255,0.1)',
    border: 'none',
    borderRadius: '10px',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow: '0 1px 3px 0 rgba(0,0,0,0.1)',
    opacity: props.disabled ? 0.6 : 1,
    cursor: props.disabled ? 'not-allowed' : 'pointer',
    transition: 'background-color .2s',
  }));

  const iconStyle = computed((): CSSProperties => ({
    width: '28px',
    height: '28px',
    marginRight: '12px',
  }));
  
  const textStyle = computed((): CSSProperties => ({
    color: '#FFFFFF',
    fontSize: '14px',
    fontFamily: 'Helvetica, sans-serif',
    // fontWeight: 'bold',
  }));
  
  const spinnerStyle = computed((): CSSProperties => ({
      width: '20px',
      height: '20px',
      border: '3px solid rgba(255, 255, 255, 0.3)',
      borderTopColor: '#FFFFFF',
      borderRadius: '50%',
      animation: 'spin 1s linear infinite',
      marginRight: '12px',
  }));

  return { buttonStyle, iconStyle, textStyle, spinnerStyle };
}