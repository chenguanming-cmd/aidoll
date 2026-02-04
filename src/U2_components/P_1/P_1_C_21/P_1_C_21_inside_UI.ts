import { computed } from 'vue';

export function useUI() {
  const layoutStyle = computed(() => ({
    position: 'absolute',
    left: '25px',
    top: '737px',
    width: '391px',
    height: '55px',
    lineHeight: '55px',
    borderRadius: '15px',
    background: 'linear-gradient(180deg, rgba(251,95,202,0.8) 0%,rgba(19,19,19,0.8) 100%)',
    color: 'rgba(255,255,255,1)',
    fontSize: '22px',
    textAlign: 'center',
    fontFamily: 'PingFangSC-bold',
    zIndex: 10,
    border: 'none',
    outline: 'none',
  }));

  const textContent = 'Sweet Travel';

  return {
    layoutStyle,
    textContent,
  };
}