import { ref } from 'vue';
const visiblePopups = ref(new Set<string>());
export function usePopup() {
  const isPopupVisible = (popupId: string): boolean => {
    return visiblePopups.value.has(popupId);
  };
  const showPopup = (popupId: string) => {
    visiblePopups.value.add(popupId);
  };
  const hidePopup = (popupId: string) => {
    visiblePopups.value.delete(popupId);
  };

  return {
    isPopupVisible,
    showPopup,
    hidePopup,
  };
}