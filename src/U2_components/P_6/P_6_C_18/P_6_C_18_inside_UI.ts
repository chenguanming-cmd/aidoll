import { reactive, CSSProperties } from 'vue';

export function useComponentStyles() {
  const containerStyle = reactive<CSSProperties>({
    position: 'absolute', left: '0px', top: '847px', width: '440px', height: '109px', zIndex: 10
  });
  const backgroundStyle = reactive<CSSProperties>({
    position: 'absolute', left: '0px', top: '0px', width: '440px', height: '109px',
    backgroundColor: 'rgba(0,0,0,0)', zIndex: -1
  });
  return { containerStyle, backgroundStyle };
}
