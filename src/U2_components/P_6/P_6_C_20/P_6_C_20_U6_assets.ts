import { ref } from 'vue';

export function useU6Assets() {
  const iconPath = ref("/static/images/P_6/P_6_E_18.png");
  
  return {
    iconPath,
  };
}