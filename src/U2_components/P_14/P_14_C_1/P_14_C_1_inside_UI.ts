import { reactive, CSSProperties } from 'vue';

export function useComponentStyles() {
  const componentStyle = reactive<CSSProperties>({
    position: 'absolute', // Changed from absolute for better centering on page
	top: '163px',
	left: '20px',
    width: '399px',
    height: '680px',
    zIndex: 1,
    boxSizing: 'border-box',
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    border: '1px solid rgba(255, 255, 255, 0.2)',
    borderRadius: '10px',
  });
  return { componentStyle };
}