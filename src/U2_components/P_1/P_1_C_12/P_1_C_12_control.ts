import { navigateToUserPage } from './P_1_C_12_U5_router';
import { useAssets } from './P_1_C_12_U6_assets'; // Import the assets composable

export function useControl(props: any, emit: (event: 'click', ...args: any[]) => void) {
  // Get the path generation function from useAssets
  const { getIconPath } = useAssets();
  // Generate the icon path using the component's name as the icon name
  const iconPath = getIconPath('P_1_E_11');

  const handleClick = () => {
    emit('click');
    navigateToUserPage();
  };

  return {
    handleClick,
    iconPath, // Return the iconPath so the template can use it
  };
}