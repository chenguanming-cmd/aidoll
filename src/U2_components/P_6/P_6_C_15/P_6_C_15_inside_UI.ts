import { reactive, CSSProperties } from 'vue';

export function useUI() {
  const containerStyle = reactive<CSSProperties>({
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '10px',
    padding: '10px',
    width: '100%',
  });

  return {
    containerStyle,
  };
}