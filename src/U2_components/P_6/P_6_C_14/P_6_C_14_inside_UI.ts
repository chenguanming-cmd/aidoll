import { reactive, CSSProperties } from 'vue';

export function useUI(scale: number = 1, baseWidth = 340) {
  const clamped = Math.max(0.05, Math.min(1, Number(scale) || 1));
  const pxWidth = `${Math.round(baseWidth * clamped)}px`;

  const bubbleStyle = reactive<CSSProperties>({
    position: 'relative',
    maxWidth: `${baseWidth + 39}px`, // 原来是 379，这里与 baseWidth 同步稍加余量
    padding: '10px 15px',
    display: 'inline-block',
    lineHeight: '1.4',
    borderRadius: '15px 15px 0px 15px',
    background: 'rgba(0,0,0,0.3)',
    color: 'rgba(255,255,255,1)',
    fontSize: '16px',
    textAlign: 'left',
    fontFamily: 'PingFangSC-regular',
    zIndex: 3,
    wordBreak: 'break-word',
    whiteSpace: 'pre-wrap',
    marginLeft: 'auto', // 推到右边
  });

  const imageStyle = reactive<CSSProperties>({
    width: pxWidth,       // ✅ 像素宽（受 scale 控制）
    height: 'auto',
    maxWidth: '100%',
    maxHeight: '200px',
    borderRadius: '10px',
    objectFit: 'contain',
    display: 'block',
    willChange: 'transform', // 动画更顺滑
  });

  return {
    bubbleStyle,
    imageStyle,
  };
}
