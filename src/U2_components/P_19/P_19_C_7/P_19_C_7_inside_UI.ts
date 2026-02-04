import { reactive, CSSProperties } from 'vue';
export function useComponentStyles(props: any) {
  const componentStyle = reactive<CSSProperties>({
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    background: 'transparent',
    border: 'none',
    cursor: 'pointer',
    width: '80px',
  });
  const iconStyle = reactive<CSSProperties>({ width: '50px', height: '50px', marginBottom: '5px' });
  const textStyle = reactive<CSSProperties>({ color: 'white', fontSize: '14px' });
  const originalText = 'Messenger';
  return { componentStyle, iconStyle, textStyle, originalText };
}