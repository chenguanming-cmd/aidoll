import { computed, CSSProperties, ComputedRef } from 'vue';
import { IProps } from './P_0_C_7_inside_Obj';

export function useComponentStyles(isDisabled: ComputedRef<boolean>) {
  const buttonStyle = computed((): CSSProperties => {
    const style: CSSProperties = {
      position: 'absolute', // Position it on top of other elements
      right: '4px',         // Align to the right of the parent
      top: '50%',           // Center it vertically
      transform: 'translateY(-50%)', // Adjust for perfect vertical centering
      zIndex: 2,            // Ensure it's on top of the input field

      width: '91px',
      height: '39px',
      lineHeight: '39px',
      borderRadius: '10px',
      background: 'linear-gradient(180deg, rgba(249,109,205,1) 0%,rgba(249,109,109,0) 100%)',
      color: 'rgba(255,255,255,1)',
      fontSize: '14px',
      textAlign: 'center',
      fontFamily: 'Ubuntu-bold',
      border: 'none',
      cursor: 'pointer',
      outline: 'none',
      transition: 'opacity 0.3s',
    };

    if (isDisabled.value) {
      style.cursor = 'not-allowed';
      style.opacity = 0.6;
    }

    return style;
  });

  return { buttonStyle };
}