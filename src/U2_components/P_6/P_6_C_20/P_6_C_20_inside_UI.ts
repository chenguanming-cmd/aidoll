import { computed, CSSProperties } from 'vue';
import { IProps } from './P_6_C_20_inside_Obj';

export function useComponentStyles(props: IProps) {
  const containerStyle = computed((): CSSProperties => {
    const disabled = !!props.disabled;
    return {
      position: 'absolute',
      left: '330px',
      top: '30px',
      width: '30px',
      height: '30px',
      zIndex: 20,
      appearance: 'none',
      background: 'transparent',
      border: 0,
      padding: 0,
      margin: 0,
      cursor: disabled ? 'not-allowed' : 'pointer',
      opacity: disabled ? 0.5 : 1,
      filter: disabled ? 'none' : 'brightness(1.5)',
      userSelect: 'none',
      WebkitTapHighlightColor: 'transparent',
      transition: 'transform .1s ease, filter .2s ease, opacity .2s ease',
      // 可选：按下微动效（不影响焦点）
      // 注意：内联 style 无法写伪类，这里仅示意；真想要请放到 scoped CSS
    };
  });
  return { containerStyle };
}
