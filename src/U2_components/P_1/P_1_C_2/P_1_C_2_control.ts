import { computed } from 'vue';
import { useAssets } from './P_1_C_2_U6_assets';

export function useControl(props: any, emit: any) {
  const { getIconPath } = useAssets();

  const iconSrc = computed(() => {
    const iconName = props.isOpen ? 'P_1_E_1_open' : 'P_1_E_1';
    return getIconPath(iconName);
  });
  
  const handleClick = () => {
    emit('click');
  };

  return {
    handleClick,
    iconSrc,
  };
}