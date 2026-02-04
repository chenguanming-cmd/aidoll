import { navigateToUserPage } from './P_6_C_34_U5_router';

export function useControl(props: any, emit: (event: 'click', ...args: any[]) => void) {
  const handleClick = () => {
    emit('click');
    navigateToUserPage();
  };

  return {
    handleClick,
  };
}
