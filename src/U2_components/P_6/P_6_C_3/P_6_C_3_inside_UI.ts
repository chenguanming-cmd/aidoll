import { reactive, CSSProperties } from 'vue';

export function useUI() {
  // 原始位置（如需别处配置，可改为从 props 传入）
  const ORIGIN_LEFT = '18px';
  const ORIGIN_TOP  = '60px';
  const MOVE_MS = 300;

  const layoutStyle = reactive<CSSProperties>({
    position: 'absolute',
    left: ORIGIN_LEFT,
    top: ORIGIN_TOP,
    borderRadius: '5px',
    background: 'linear-gradient(-88.79deg, rgba(255,255,255,0.3) 0.99%, rgba(255,255,255,0.1) 98.07%)',
    minWidth: '56px',
    height: 'auto',
    padding: '0 5px',

    color: '#FFCCEF',
    fontSize: '18px',
    lineHeight: 1,
    textAlign: 'center',
    whiteSpace: 'nowrap',
    userSelect: 'none',

    textShadow: [
      '0 0 6px rgba(255, 182, 226, 0.96)',
      '0 0 30px rgba(255, 182, 226, 0.40)',
      '0 0 12px rgba(255, 64, 160, 0.60)',
      '0 0 22px rgba(255, 64, 160, 0.90)',
      '0 0 38px rgba(255, 64, 160, 0.88)',
      '0 0 60px rgba(255, 64, 160, 1.00)',
    ].join(', '),

    fontFamily:
      '"Vibur", cursive, "PingFang SC", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, "Noto Sans", "Apple Color Emoji", "Segoe UI Emoji"',

    letterSpacing: '0.5px',
    zIndex: 3,

    // ✅ 新增：用 transform + 过渡来平滑移动/缩放
    transform: 'translate(0, 0) scale(1)',
    transition: `left ${MOVE_MS}ms ease, top ${MOVE_MS}ms ease, transform ${MOVE_MS}ms ease, z-index 0ms`,
  });

  // ✅ 移到屏幕中心并放大 3 倍
  function toCenter() {
    layoutStyle.left = '50%';
    layoutStyle.top = '50%';
    layoutStyle.transform = 'translate(-50%, -50%) scale(3)';
    (layoutStyle as any).zIndex = 999;
  }

  // ✅ 回到原位与原始大小
  function toOrigin() {
    layoutStyle.left = ORIGIN_LEFT;
    layoutStyle.top = ORIGIN_TOP;
    layoutStyle.transform = 'translate(0, 0) scale(1)';
    (layoutStyle as any).zIndex = 3;
  }

  return { layoutStyle, toCenter, toOrigin, MOVE_MS };
}
