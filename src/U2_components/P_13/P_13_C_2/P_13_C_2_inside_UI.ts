import { reactive, CSSProperties } from 'vue';

export function useComponentStyles() {
  // FID_P13_C2_003
  const componentStyle = reactive<CSSProperties>({
    width: '100%',
    height: '80px',
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: '8px',
    marginBottom: '20px',
    boxSizing: 'border-box',
    border: '1px solid rgba(255, 255, 255, 0.2)',
  });
  return { componentStyle };
}