import { computed, type CSSProperties } from 'vue';

import type { P_6_C_5_Props } from './P_6_C_5_inside_Obj';

interface Ctx {
  progressStyleBase: CSSProperties;
  innerStyleBase: CSSProperties;
  percentBaseStyle: CSSProperties;
  primary: { r: number; g: number; b: number };
  alphaStrong: number;
  alphaWeak: number;
  innerSize: number;
}

export function useControl(props: P_6_C_5_Props, ctx: Ctx) {
  const clamped = computed(() => {
    const v = Number(props.value ?? 0);
    return Math.max(0, Math.min(100, Math.floor(v)));
  });

  // 水位：值越高，top 越小（视觉上“水位上升”）
  const waterTop = computed(() => `${100 - clamped.value}%`);

  const rgba = (a: number) => `rgba(${ctx.primary.r}, ${ctx.primary.g}, ${ctx.primary.b}, ${a})`;

  const progressStyle = computed<CSSProperties>(() => ({
    ...ctx.progressStyleBase,
    // 轻微动态光晕（值越大越亮一点点）
    boxShadow: `0 0 ${10 + clamped.value / 10}px ${rgba(0.35)}`,
    borderColor: rgba(1),
  }));

  const innerStyle = computed<CSSProperties>(() => ({
    ...ctx.innerStyleBase,
    borderColor: 'rgba(0,0,0,0.55)',
  }));

  const waterCommon: CSSProperties = {
    // 动态过渡（提升观感）
    transition: 'top 1s ease',
    boxShadow: `0 0 20px ${rgba(0.2)}`,
  };

  const waterStyle1 = computed<CSSProperties>(() => ({
    ...waterCommon,
    top: waterTop.value,
    background: rgba(ctx.alphaStrong), // 深一点
  }));

  const waterStyle2 = computed<CSSProperties>(() => ({
    ...waterCommon,
    top: waterTop.value,
    background: rgba(ctx.alphaWeak), // 浅一点
  }));

  const percentStyle = computed<CSSProperties>(() => ({
    ...ctx.percentBaseStyle,
    // 字号依据尺寸自适应
    fontSize: `${ctx.innerSize / 3}px`,
    color:'#FFC6EC',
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
