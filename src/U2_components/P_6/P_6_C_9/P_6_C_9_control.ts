import { computed, type CSSProperties } from 'vue';
import type { IProps } from './P_6_C_9_inside_Obj';

interface Ctx {
  progressStyleBase: CSSProperties;
  innerStyleBase: CSSProperties;
  percentBaseStyle: CSSProperties;
  primary: { r: number; g: number; b: number };
  alphaStrong: number;
  alphaWeak: number;
  innerSize: number;
}

export function useControl(props: IProps, ctx: Ctx) {
  const clamped = computed(() => {
    const v = Number(props.value ?? 0);
    return Math.max(0, Math.min(100, Math.floor(v)));
  });

  // 数值越大水位越高 => top 越小
  const waterTop = computed(() => `${100 - clamped.value}%`);

  const rgba = (a: number) => `rgba(${ctx.primary.r}, ${ctx.primary.g}, ${ctx.primary.b}, ${a})`;

  const progressStyle = computed<CSSProperties>(() => ({
    ...ctx.progressStyleBase,
    boxShadow: `0 0 ${10 + clamped.value / 10}px ${rgba(0.35)}`,
    borderColor: rgba(1),
  }));

  const innerStyle = computed<CSSProperties>(() => ({
    ...ctx.innerStyleBase,
    borderColor: 'rgba(0,0,0,0.55)',
  }));

  const waterCommon: CSSProperties = {
    transition: 'top 1s ease',
    boxShadow: `0 0 20px ${rgba(0.2)}`,
  };

  const waterStyle1 = computed<CSSProperties>(() => ({
    ...waterCommon,
    top: waterTop.value,
    background: rgba(ctx.alphaStrong),
  }));

  const waterStyle2 = computed<CSSProperties>(() => ({
    ...waterCommon,
    top: waterTop.value,
    background: rgba(ctx.alphaWeak),
  }));

  const percentStyle = computed<CSSProperties>(() => ({
    ...ctx.percentBaseStyle,
    fontSize: `${ctx.innerSize / 3}px`,
    color: '#813E00',
  }));

  return {
    clamped,
    progressStyle,
    innerStyle,
    waterStyle1,
    waterStyle2,
    percentStyle,
  };
}
