import { ref } from 'vue';

// Provides a fallback static image path.
export function useU6Assets() {
  const fallbackImagePath = ref('/static/images/P_6/P_6_E_45.png');
  return {
    fallbackImagePath,
  };
}
