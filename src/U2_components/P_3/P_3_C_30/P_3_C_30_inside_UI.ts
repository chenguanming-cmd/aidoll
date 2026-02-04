import { reactive, CSSProperties } from 'vue';

export function useUI() {
  const texts = {
    // Text for P_3_E_30
    costReminderText: 'Continue will spend 50',
  };
  const styles = reactive({
    // Style for P_3_E_30
    costReminderStyle: {
      position: 'absolute',
      left: '134px',
      top: '732px',
      width: '149px',
      height: '20px',
      lineHeight: '20px',
      color: 'rgba(112,112,112,1)',
      fontSize: '14px',
      textAlign: 'left',
      fontFamily: 'PingFangSC-regular',
      zIndex: 60,
    } as CSSProperties,

    // Style for P_3_E_31
    diamondIconStyle: {
      position: 'absolute',
      left: '287px',
      top: '732px',
      width: '20px',
      height: '20px',
      zIndex: 60,
    } as CSSProperties,
  });
  return {
      texts,
      styles,
  };
}
