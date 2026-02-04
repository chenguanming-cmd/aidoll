export function useControl(props: any, emit: (event: 'click', ...args: any[]) => void) {
  const handleClick = (event: MouseEvent) => {
    emit('click', event);
  };
  return {
    handleClick,
  };
}