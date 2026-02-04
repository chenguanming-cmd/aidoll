import { navigateToUserPage } from './P_1_C_17_U5_router';
import { useAssets } from './P_1_C_17_U6_assets'; // Import the assets composable
import { CommandExecutor } from '@/U9_domain/DC/core/CommandExecutor';

export function useControl(props: any, emit: (event: 'click', ...args: any[]) => void) {
  // Get the path generation function from useAssets
  const { getIconPath } = useAssets();
  // Generate the icon path using the component's name as the icon name
  const iconPath = getIconPath('P_1_E_15');

  const handleClick = () => {
    // 触发 Pack 5 预加载
    CommandExecutor.getInstance().dispatch('P_1_C_17 点击');
    emit('click');
    navigateToUserPage();
  };

  return {
    handleClick,
    iconPath, // Return the iconPath so the template can use it
  };
}