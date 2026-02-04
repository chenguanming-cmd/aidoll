import { reactive, CSSProperties } from 'vue';

export function useComponentStyles() {
  const containerStyle = reactive<CSSProperties>({
    width: '100%',
    display: 'flex',
    flexDirection: 'column',
    position: 'relative',
  });

  const formItemStyle = reactive<CSSProperties>({
    position: 'relative', // 关键：为内部的绝对定位按钮提供锚点
    display: 'flex',
    alignItems: 'center',
    width: '100%',
  });

  const errorMessageStyle = reactive<CSSProperties>({
    color: '#FF5C5C',
    fontSize: '12px',
    marginTop: '4px',
    textAlign: 'left',
    // fontStyle: 'italic',
  });

  return { containerStyle, formItemStyle, errorMessageStyle };
}