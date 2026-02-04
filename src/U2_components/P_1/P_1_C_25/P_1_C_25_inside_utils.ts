export function useCarouselEvents(props: any, emit: any) {
  const handleCarouselChange = (currentIndex: number, prevIndex: number) => {
    const rawItems = props?.items;
    const items = Array.isArray(rawItems) ? rawItems : (rawItems?.value ?? []);
    const item = items[currentIndex];
    if (item) {
      emit('change', { index: currentIndex, item: item });
    }
  };

  return {
    handleCarouselChange,
  };
}
