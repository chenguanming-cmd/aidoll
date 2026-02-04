import { navigateToUserPage } from './P_17_C_16_U5_router';
import { buttonImagePath } from './P_17_C_16_U6_assets';

export function useControl(props: any, emit: (event: 'click', ...args: any[]) => void) {
  // [FID_P17_C16_001]
  const handleClick = () => {
    emit('click');
    navigateToUserPage();
  };

  const iconPath = buttonImagePath;
  return {
    handleClick,
    iconPath,
  };
}