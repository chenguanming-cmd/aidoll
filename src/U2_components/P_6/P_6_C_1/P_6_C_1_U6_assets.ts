import { ref } from 'vue';

export function useAssets() {
  const iconPath = ref("/static/images/P_6/P_6_E_2.png");
  return {
    iconPath,
  };
}