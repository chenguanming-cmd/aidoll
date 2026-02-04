import { reactive, CSSProperties } from 'vue';

export function useComponentStyles() {
  const componentStyle = reactive<CSSProperties>({
    position: 'absolute',
    left: '32px',
    top: '155px',
    width: '58px',
    height: '58px',
    zIndex: 5,
  });

  return { componentStyle };
}
