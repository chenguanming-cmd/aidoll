import { computed, type CSSProperties } from 'vue';

/**
 * 这里统一定义尺寸/定位，方便与你现有 UI 对齐。
 * 你可以按需微调 left/top/size/border 等常量。
 */
export function useUI() {
  const size = 80;          // 圆的直径
  const outerBorder = 2;    // 外圈描边
  const innerBorder = 3;    // 内圈描边
  const left = 20;          // 组件左上角位置
  const top = 80;

  // 主色（与现有粉色系一致）
  const primary = { r: 251, g: 95, b: 202 };
  const alphaStrong = 0.35;  // 深水
  const alphaWeak = 0.35;   // 浅水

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
    width: `${size - outerBorder * 4.5}px`,
    height: `${size - outerBorder * 4.5}px`,
    border: `${innerBorder}px solid rgba(0,0,0,0.5)`,
    transition: 'all 1s ease',
  }));

  const percentBaseStyle = computed<CSSProperties>(() => ({
    lineHeight: `${innerSize}px`,
    textShadow: '0 0 10px rgba(182, 42, 134, 0.6)',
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
