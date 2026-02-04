export function useControl(props: any, emit: (event: 'click' | 'cardClick', ...args: any[]) => void) {
  const handleClick = () => {
    // 抛出带有 ID 的事件，供 C4 捕获
    emit('cardClick', props.itemData.characterId);
  };

  return {
    handleClick,
  };
}