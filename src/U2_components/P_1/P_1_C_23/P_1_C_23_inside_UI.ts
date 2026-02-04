import { computed } from 'vue';

export function useUI(props: { unlocked: boolean }) {
  const baseStyle = {
    position: 'absolute',
    left: '14px',
    top: '811px',
    width: '391px',
    height: '55px',
    lineHeight: '55px',
    borderRadius: '15px',
    fontSize: '22px',
    textAlign: 'center',
    fontFamily: 'PingFangSC-bold',
    zIndex: 3,
    border: 'none',
    outline: 'none',
  };

  const lockedStyle = {
    ...baseStyle,
    background: 'linear-gradient(180deg, rgba(112,112,112,1) 0%,rgba(19,19,19,1) 100%)',
    color: 'rgba(114,114,114,1)',
  };

  const unlockedStyle = {
    ...baseStyle,
    background: 'linear-gradient(180deg, rgba(251,95,202,1) 0%,rgba(19,19,19,1) 100%)',
    color: 'rgba(255,255,255,1)',
  };

  const uiState = computed(() => {
    if (props.unlocked) {
      return {
        textContent: 'Chat with her',
        style: unlockedStyle,
      };
    }
    return {
      textContent: 'Chat with her（ Locked ）',
      style: lockedStyle,
    };
  });

  return {
    uiState,
  };
}