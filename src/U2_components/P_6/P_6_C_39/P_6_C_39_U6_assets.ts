import { ref } from 'vue';



export function useU6Assets() {

  // The primary image comes from props. This can be a fallback or background.

  const cardBackgroundImagePath = ref('/static/images/P_6/P_6_E_34.png');

  return {

    cardBackgroundImagePath,

  };

}