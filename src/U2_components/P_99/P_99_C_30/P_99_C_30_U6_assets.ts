import { computed } from 'vue';

// Path for the '体力icon'
const energyIconPath = '/static/images/P_99/P_99_E_36.png';

// Path for the '钻石icon'
const diamondIconPath = '/static/images/P_99/P_99_E_34.png';

export function useAssets() {
  return {
    energyIconPath: computed(() => energyIconPath),
    diamondIconPath: computed(() => diamondIconPath),
  };
}
