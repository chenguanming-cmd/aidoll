// P_6_C_13_inside_UI.ts
import { reactive, CSSProperties } from 'vue';

export function useUI(scale: number = 1, baseWidth = 340) {
  const clamped = Math.max(0.05, Math.min(1, Number(scale) || 1));
  const pxWidth = `${Math.round(baseWidth * clamped)}px`;

  const bubbleStyle = reactive<CSSProperties>({
    position: 'relative',
    alignSelf: 'flex-start',
    maxWidth: `${baseWidth}px`,
    padding: '10px 15px',
    display: 'inline-block',
    lineHeight: '1.4',
    borderRadius: '15px 15px 15px 0px',
    background: 'linear-gradient(-88.79deg, rgba(249,109,205,0.3) 0.99%,rgba(19,19,19,0.5) 98.07%)',
    color: 'rgba(255,255,255,1)',
    fontSize: '16px',
    textAlign: 'left',
    fontFamily: 'PingFangSC-regular',
    zIndex: 3,
    wordBreak: 'break-word',
    whiteSpace: 'pre-wrap',
  });

  const imageStyle = reactive<CSSProperties>({
    width: pxWidth,         // ✅ 像素宽
    height: 'auto',
    maxWidth: '100%',
    maxHeight: '200px',
    borderRadius: '10px',
    objectFit: 'contain',
    display: 'block',
    willChange: 'transform', // ✅ 动画更顺滑
  });

  return {
    bubbleStyle,
    imageStyle,
  };
}
