import { computed, CSSProperties } from 'vue';
import { IProps } from './P_6_C_39_inside_Obj';

export function useComponentStyles(props: IProps) {
  const containerStyle = computed<CSSProperties>(() => ({
    width: '80px',
    height: '145px',
    zIndex: 5,
    cursor: props.disabled ? 'default' : 'pointer',
    opacity: props.disabled ? 0.6 : 1,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'space-around',
    padding: '8px',
    boxSizing: 'border-box',
    border: props.isSelected && !props.disabled ? '2px solid #FB5FCA' : '2px solid transparent',
    borderRadius: '10px',
    background: props.isSelected && !props.disabled ? 'linear-gradient(180deg, rgba(255,60,0,0) 50%,rgba(251,95,202,1) 100%)' : 'rgba(255, 255, 255, 0.1)',
    transform: props.isSelected && !props.disabled ? 'scale(1.05)' : 'scale(1)',
    transition: 'border 0.2s ease-in-out, opacity 0.2s ease-in-out, transform 0.2s ease-in-out',
  }));

  const imageStyle: CSSProperties = {
    width: '60px',
    height: '60px',
    objectFit: 'contain',
  };

  const nameStyle: CSSProperties = {
    color: '#FFFFFF',
    fontSize: '14px',
    textAlign: 'center',
    marginTop: '5px',
  };

  const priceStyle: CSSProperties = {
    color: '#FFFFFF',
    fontSize: '12px',
    textAlign: 'center',
    marginTop: '5px',
  };

  return {
    containerStyle,
    imageStyle,
    nameStyle,
    priceStyle,
  };
}
