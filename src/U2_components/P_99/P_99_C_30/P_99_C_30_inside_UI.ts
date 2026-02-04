import { reactive, CSSProperties } from 'vue';

export function useComponentStyles() {
  const containerStyle = reactive<CSSProperties>({
    position: 'relative',
    width: '100%',
    height: '100%',
  });

  const energyIconStyle = reactive<CSSProperties>({
    position: 'absolute',
    left: '152px',
    top: '80px',
    width: '30px',
    height: '30px',
    zIndex: 50,
  });

  const diamondIconStyle = reactive<CSSProperties>({
    position: 'absolute',
    left: '25px', // 根据UI调整位置
    top: '80px',
    width: '30px',
    height: '30px',
    zIndex: 50,
  });

  return { 
    containerStyle,
    energyIconStyle,
    diamondIconStyle,
  };
}
