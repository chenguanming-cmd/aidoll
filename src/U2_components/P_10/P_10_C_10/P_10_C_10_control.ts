export function useControl(props: any, emit: (event: 'click', ...args: any[]) => void) {
  const handleClick = () => {
    emit('click');
    // [Fix] Logic moved to Page -> Store. Removed: navigateToUserPage(); 
  };

  return {
    handleClick,
  };
}