import { ref } from 'vue';

export function useU6Assets() {
  // 只提供一个明确的 src
  const iconPath = ref('/static/images/P_6/P_6_E_24.png');
  return { iconPath };
}
