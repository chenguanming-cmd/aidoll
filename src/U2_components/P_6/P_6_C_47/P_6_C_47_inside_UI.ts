import { computed, type CSSProperties } from 'vue';
import type { IProps } from './P_6_C_47_inside_Obj';

export function useUI(
  props: IProps,
  state: { isBoostActive: { value: boolean } }
) {
  const maskStyle = computed<CSSProperties>(() => {
    const style: CSSProperties = {
      position: 'absolute',
      inset: 0,
      pointerEvents: 'none',
      zIndex: props.zIndex ?? 5,
      // 粉色光感蒙版
      background: `
        radial-gradient(
          circle at 50% 50%,
          rgba(251, 95, 202, 0.00) 0%,
          rgba(251, 95, 202, 0.12) 100%
        )
      `,
      // 如需更亮可打开：mixBlendMode: 'screen',
      opacity: props.debug ? 0.5 : (state.isBoostActive.value ? 1 : 0),
      transition: 'opacity .25s ease',   // 与 C4 一致的丝滑过渡
      willChange: 'opacity',
      backfaceVisibility: 'hidden',
    };
    return style;
  });

  return { maskStyle };
}
