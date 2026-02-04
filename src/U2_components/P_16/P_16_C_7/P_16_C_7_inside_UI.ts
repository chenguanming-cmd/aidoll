import { reactive, CSSProperties } from 'vue';

export function useComponentStyles() {
  const componentStyle = reactive<CSSProperties>({
    position: 'absolute',
    left: '78px',
    top: '100px',
    width: '30px',
    height: '30px',
    zIndex: 3,
  });

  return { componentStyle };
}
