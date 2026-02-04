import { computed, CSSProperties } from 'vue';
import { IProps } from './P_17_C_9_inside_Obj';

export function useComponentStyles(props: IProps) {
  const elementStyle = computed((): CSSProperties => {
    const style: CSSProperties = {
      position: 'absolute',
      left: '25px',
      top: '563px',
      width: '390px',
      height: '183px',
      lineHeight: '28px',
      borderRadius: '15px 0px 15px 0px',
      backgroundColor: 'rgba(6,6,6,0.34)',
      color: 'rgba(255,255,255,1)',
      fontSize: '20px',
      textAlign: 'center',
      boxShadow: '0px 0px 20px 0px rgba(128,128,128,1)',
      fontFamily: 'PingFangSC-regular',
      zIndex: 2,
      border: '1px solid transparent', // Default border
      boxSizing: 'border-box',
    };

    if (props.isSelected) {
      style.border = '2px solid rgba(255,255,255,0.5)';
    }
    return style;
  });
  return { elementStyle };
}

export function useLibraryComponent(props: IProps) {
  const containerStyle = computed((): CSSProperties => {
    const style: CSSProperties = {};
    if (props.direction === 'vertical') {
      style.display = 'flex';
      style.flexDirection = 'column';
    } else if (props.direction === 'horizontal') {
      style.display = 'flex';
      style.flexDirection = 'row';
    }
    return style;
  });
  return { containerStyle };
}

export function useElementContent() {
    const textContent = computed(() => ''); // Text content removed as it's a container
    return { textContent };
}