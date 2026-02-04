import { computed, CSSProperties } from 'vue';
import { IProps } from './P_99_C_24_inside_Obj';

export function useComponentStyles(props: IProps) {
  const overlayStyle = computed((): CSSProperties => ({
    position: 'fixed',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 51,
  }));

  const dialogStyle = computed((): CSSProperties => ({
    width: '320px',
    padding: '20px',
    backgroundColor: 'rgba(18,17,21,0.8)',
    borderRadius: '12px',
    boxShadow: '0 4px 20px rgba(0, 0, 0, 0.25)',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '20px',
    zIndex: 50,
  }));
  
  // --- Updated imageStyle ---
  const imageStyle = computed((): CSSProperties => ({
    width: '100%',     // Make image width match the dialog's content area
    height: 'auto',      // Adjust height automatically to maintain aspect ratio
    objectFit: 'contain', // Ensure the entire image is visible
    borderRadius: '0px', // Optional: add a slight border radius to the image
  }));

  const textStyle = computed((): CSSProperties => ({
    color: 'rgba(255,255,255,1)',
    fontSize: '15px',
    textAlign: 'center',
    fontFamily: 'PingFangSC-regular',
    width: '100%',
  }));

  const buttonsContainerStyle = computed((): CSSProperties => ({
    display: 'flex',
    justifyContent: 'space-around',
    width: '100%',
  }));

  return { overlayStyle, dialogStyle, imageStyle, textStyle, buttonsContainerStyle };
}