import { reactive, computed, CSSProperties } from 'vue';
import { IProps } from './P_99_C_3_inside_Obj';

export function useComponentStyles() {
  const componentStyle = reactive<CSSProperties>({
    position: 'absolute',
    left: '18px',
    top: '10px',
    width: '39px',
    height: '23px',
    zIndex: 51,
  });

  return { componentStyle };
}

export function useTextStyles(props: IProps) { // Accept props
  const textStyle = computed((): CSSProperties => ({
    lineHeight: '23px',
    fontSize: '16px',
    textAlign: 'center',
    fontFamily: 'PingFangSC-regular',
    color: props.isSelected ? 'rgba(255,255,255,1)' : 'rgba(100,100,100,1)', // Use prop
  }));

  return { textStyle };
}