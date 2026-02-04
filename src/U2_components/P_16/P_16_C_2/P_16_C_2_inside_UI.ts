import { reactive, CSSProperties } from 'vue';

export function useComponentStyles() {
  const componentStyle = reactive<CSSProperties>({
    position: 'relative',
    width: '130px', 
    height: '220px', 
    cursor: 'pointer',
    overflow: 'hidden',
  });

  return { componentStyle };
}