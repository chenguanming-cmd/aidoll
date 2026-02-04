import { computed } from 'vue';



const iconPath = '/static/images/P_99/P_99_E_33.png';



export function useAssets() {

  return {

    iconPath: computed(() => iconPath)

  };

}