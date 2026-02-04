import { ref } from 'vue';

export function useAssets() {
  // 指向 /static/images/P_6/P_6_E_8.png
  const src = ref('/static/images/P_6/P_6_E_8.png');
  return { src };
}
