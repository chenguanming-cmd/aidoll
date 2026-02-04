import { computed, type CSSProperties } from 'vue';

/**
 * 礼物值泡泡（与好感度泡泡同风格、同尺寸）
 * 位置放在礼物图标下方，可按需微调 left/top/size/border。
 */
export function useUI() {
  const size = 80;        // 圆直径（与你的 P_6_C_5 一样）
  const outerBorder = 2;  // 外圈描边
  const innerBorder = 3;  // 内圈描边
  const left = 20;        // 放在礼物条的起始位置附近
  const top = 175;

  // 主色（礼物组件用紫色系，延续你原来条形渐变主色 #A165FF）
  const primary = { r: 210, g: 185, b: 150 };
  const alphaStrong = 0.35;
  const alphaWeak = 0.35;

  // 与你在 P_6_C_5 中相同的“可视内圈尺寸”计算方式
  const innerSize = size - (outerBorder + innerBorder) * 2;

  const containerStyle = computed<CSSProperties>(() => ({
    position: 'absolute',
    left: `${left}px`,
    top: `${top}px`,
    width: `${size}px`,
    height: `${size}px`,
    zIndex: 3,
  }));

  const progressStyleBase = computed<CSSProperties>(() => ({
    width: `${size}px`,
    height: `${size}px`,
    borderRadius: '50%',
    border: `${outerBorder}px solid rgb(${primary.r}, ${primary.g}, ${primary.b})`,
    transition: 'all 1s ease',
  }));

  const innerStyleBase = computed<CSSProperties>(() => ({
    left: `${outerBorder}px`,
    top: `${outerBorder}px`,
    // 这里复用你对好感度泡泡做过的“略缩”算法，贴合描边厚度的视觉
    width: `${size - outerBorder * 4.5}px`,
    height: `${size - outerBorder * 4.5}px`,
    border: `${innerBorder}px solid rgba(0,0,0,0.5)`,
    transition: 'all 1s ease',
  }));

  const percentBaseStyle = computed<CSSProperties>(() => ({
    lineHeight: `${innerSize}px`,
    textShadow: '0 0 10px rgba(210,185,150, 0.55)',
  }));

  return {
    containerStyle,
    progressStyleBase: progressStyleBase.value,
    innerStyleBase: innerStyleBase.value,
    percentBaseStyle: percentBaseStyle.value,
    primary,
    alphaStrong,
    alphaWeak,
    innerSize,
  };
}
