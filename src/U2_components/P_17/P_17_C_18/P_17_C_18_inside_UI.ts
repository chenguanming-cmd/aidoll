import { reactive, CSSProperties } from 'vue';
import { IProps } from './P_17_C_18_inside_Obj';

export function useComponentStyles(props: IProps) {
  const componentStyle = reactive({
    // MODIFIED: This is now a full-screen, semi-transparent overlay.
    overlay: {
      position: 'absolute',
      top: 0,
      left: 0,
      width: '100vw',
      height: '100vh',
      backgroundColor: 'rgba(0, 0, 0, 0.5)',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      zIndex: 10,
    } as CSSProperties,
    // MODIFIED: This now holds the styles for the popup panel itself.
    container: {
	  left: '25px',
	  top: '160px',
      position: 'absolute',
      width: '390px',
      height: '592px',
      backgroundColor: 'rgba(18,17,21,0.8)',
      boxShadow: '0px 0px 20px 0px rgba(255,255,255,0.5)',
      borderRadius: '15px',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
    } as CSSProperties,
  });

  return { componentStyle };
}

export function useImageStyles(props: IProps) {
  const imageStyle = reactive<CSSProperties>({
    position: 'absolute',
    left: '47px',
    top: '90px',
    width: '300px',
    height: '368px',
    zIndex: 5,
  });

  return { imageStyle };
}

// ADDED: A new composable for the title styles.
export function useTitleStyles(props: IProps) {
  const titleStyle = reactive<CSSProperties>({
    position: 'absolute',
    left: '100px',
    top: '35px',
    width: '194px',
    height: '22px',
    lineHeight: '22px',
    color: 'rgba(255,255,255,1)',
    fontSize: '15px',
    textAlign: 'center',
    fontFamily: 'PingFangSC-regular',
  });
  return { titleStyle };
}