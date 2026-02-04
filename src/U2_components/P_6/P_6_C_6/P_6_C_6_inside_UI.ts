import { reactive, type CSSProperties } from 'vue';

export function useUI() {
  // 按原文本位置放置图片（232, 128），尺寸可按需再调
  const imageStyle = reactive<CSSProperties>({
    position: 'absolute',
    left: '78px',
    top: '130px',
    width: '35px',
    height: '35px',
    zIndex: 3,
    objectFit: 'contain',
    pointerEvents: 'none',
  });

  return { imageStyle };
}
