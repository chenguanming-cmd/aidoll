import { navigateToUserPage } from './P_2_C_2_U5_router';

export function useControl(props: any, emit: (event: 'click', ...args: any[]) => void) {
  const handleClick = () => {
    emit('click');
    navigateToUserPage();
  };

  return {
    handleClick,
  };
}
