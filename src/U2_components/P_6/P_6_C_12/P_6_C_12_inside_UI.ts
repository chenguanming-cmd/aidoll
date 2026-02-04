import { reactive, type CSSProperties } from 'vue';

export function useUI() {
  const containerStyle = reactive<CSSProperties>({
    position: 'absolute',
    top: '260px',     // 你的既定位置
    left: '0px',
    width: '440px',
    height: '500px',
    overflow: 'hidden',
  });
  return { containerStyle };
}
