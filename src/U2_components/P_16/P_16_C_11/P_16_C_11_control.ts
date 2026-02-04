import { navigateToUserPage } from './P_16_C_11_U5_router';

export function useControl(props: any, emit: (event: 'click', ...args: any[]) => void) {
  // [FID_P16_C11_002]
  const handleClick = () => {
    emit('click');
    navigateToUserPage();
  };
  return { handleClick };
}