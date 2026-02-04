import { ref } from 'vue';



export function useU6Assets() {

  // Provides a fallback static image path, though the component uses a prop.

  const fallbackImagePath = ref('/static/images/P_6/P_6_E_45.png');

  return {

    fallbackImagePath,

  };

}