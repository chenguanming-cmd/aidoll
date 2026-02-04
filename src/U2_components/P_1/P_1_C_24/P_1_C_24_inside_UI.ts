import { computed } from 'vue';

export function useUI() {
  const layoutStyle = computed(() => ({
    position: 'absolute',
    left: '0px',
    top: '878px',
    width: '100%',
    height: '22px',
    lineHeight: '22px',
    color: 'rgba(187,187,187,1)',
    fontSize: '15px',
    textAlign: 'center',
    fontFamily: 'PingFangSC-regular',
    zIndex: 3,
  }));

  const textContent = 'You need to unlock the story character branch first.';

  return {
    layoutStyle,
    textContent,
  };
}