import { computed } from 'vue';

export function useUI() {
  const containerStyle = computed(() => ({
    position: 'relative',
    width: '440px',
    height: '956px',
    overflow: 'hidden',
  }));

  const imageStyle = computed(() => ({
    position: 'absolute',
    left: '0px',
    top: '0px',
    width: '440px',
    height: '956px',
    zIndex: 1,
  }));

  return {
    containerStyle,
    imageStyle,
  };
}