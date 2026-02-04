import { ref } from 'vue';

export function useAssets() {
  const iconSrc = ref('/static/images/P_6/P_6_E_4.png');
  return { iconSrc };
}
