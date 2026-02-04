import { reactive, type CSSProperties } from 'vue';

export function useUI() {
  // 复用你之前在 P_6_C_8 里图片的定位与尺寸
  const imageStyle = reactive<CSSProperties>({
    position: 'absolute',
    left: '73px',
    top: '215px',
    width: '50px',
    height: '50px',
    zIndex: 5,
    pointerEvents: 'none',
    objectFit: 'contain',
  });

  return { imageStyle };
}
