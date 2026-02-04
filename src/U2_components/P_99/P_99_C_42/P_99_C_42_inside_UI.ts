import { reactive, CSSProperties } from 'vue';

export function useDialogStyles() {
  const dialogOverlayStyle = reactive<CSSProperties>({
    position: 'fixed',
    top: 0,
    left: 0,
    width: '100vw',
    height: '100vh',
    // Change background to transparent so content behind it is visible
    backgroundColor: 'transparent',
    // Allow clicks to pass through the overlay to content behind it
    pointerEvents: 'none',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1000,
  });

  const dialogContentStyle = reactive<CSSProperties>({
    // backgroundColor: 'white',
    padding: '20px',
    borderRadius: '8px',
    boxShadow: '0 2px 12px 0 rgba(0,0,0,.1)',
    position: 'relative',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    // Ensure the dialog box itself can still be clicked
    pointerEvents: 'auto',
  });

  return {
    dialogOverlayStyle,
    dialogContentStyle,
  };
}