import { reactive, CSSProperties } from 'vue';

export function useUI() {
  const layoutStyle = reactive<CSSProperties>({
    position: 'absolute',
    left: '18px',
    top: '35px',
	borderRadius: '5px 5px 5px 5px',
	background: 'linear-gradient(-88.79deg, rgba(255,255,255,0.3) 0.99%,rgba(255,255,255,0.1) 98.07%)',
    // 尽量不限制宽度，避免“Level.10+”截断
    minWidth: '56px',
    height: 'auto',
    padding: '0 5px',


    color: '#FFF',
    fontSize: '18px',
    lineHeight: 1,
    textAlign: 'center',
    whiteSpace: 'nowrap',
    userSelect: 'none',

    // 粉色霓虹发光（无动画）
    textShadow: [
      '0 0 6px rgba(255, 182, 226, 0.96)',
      '0 0 30px rgba(255, 182, 226, 0.40)',
      '0 0 12px rgba(255, 64, 160, 0.60)',
      '0 0 22px rgba(255, 64, 160, 0.90)',
      '0 0 38px rgba(255, 64, 160, 0.88)',
      '0 0 60px rgba(255, 64, 160, 1.00)'
    ].join(', '),

    // 字体优先 Vibur，不在则优雅降级
    fontFamily:
      '"Vibur", cursive, "PingFang SC", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, "Noto Sans", "Apple Color Emoji", "Segoe UI Emoji"',

    letterSpacing: '0.5px',
    zIndex: 3,
  });

  return {
    layoutStyle,
  };
}