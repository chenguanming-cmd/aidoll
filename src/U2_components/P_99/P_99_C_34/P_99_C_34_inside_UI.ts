import { reactive, CSSProperties } from 'vue';

export function useComponentStyles() {
  const overlayStyle = reactive<CSSProperties>({
    position: 'fixed',
    top: 0,
    left: 0,
    width: '100vw',
    height: '100vh',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1000,
  });

  const dialogStyle = reactive<CSSProperties>({
    position: 'relative',
    backgroundColor: 'transparent',
  });

  // Animation properties have been removed from these style objects
  const glowTopLeftStyle = reactive<CSSProperties>({
    position: 'absolute',
    left: '-100px',
    top: '101px',
    width: '390px',
    height: '328px',
    borderRadius: '15px 15px 15px 15px',
    background: 'linear-gradient(43.57deg, rgba(104,41,88,0) 48.2%, rgba(104,41,88,1) 100.49%)',
    zIndex: 51,
  });

  const glowTopRightStyle = reactive<CSSProperties>({
    position: 'absolute',
    left: '-100px',
    top: '101px',
    width: '390px',
    height: '328px',
    borderRadius: '15px 15px 15px 15px',
    background: 'linear-gradient(318.41deg, rgba(104,41,88,0) 47.51%, rgba(104,41,88,1) 99.54%)',
    zIndex: 51,
  });

  const glowBottomRightStyle = reactive<CSSProperties>({
    position: 'absolute',
    left: '-100px',
    top: '528px',
    width: '390px',
    height: '328px',
    borderRadius: '15px 15px 15px 15px',
    background: 'linear-gradient(138.41deg, rgba(104,41,88,0) 48.2%, rgba(104,41,88,1) 100.49%)',
    zIndex: 52,
  });
  
  const glowBottomLeftStyle = reactive<CSSProperties>({
    position: 'absolute',
    left: '-100px',
    top: '528px',
    width: '390px',
    height: '328px',
    borderRadius: '15px 15px 15px 15px',
    background: 'linear-gradient(223.57deg, rgba(104,41,88,0) 47.51%, rgba(104,41,88,1) 99.54%)',
    zIndex: 52,
  });

  return { 
    overlayStyle, 
    dialogStyle, 
    glowTopLeftStyle,
    glowTopRightStyle,
    glowBottomRightStyle,
    glowBottomLeftStyle,
  };
}