import { computed } from 'vue';

export function useUI() {
  const badgeStyle = computed(() => {
    return {
      position: 'absolute' as const,
      left: '409px',
      top: '325px',
      width: '15px',
      height: '15px',
      backgroundColor: 'rgba(251,95,202,1)',
      boxShadow: '0px 0px 10px 0px rgba(251,95,202,1)',
      border: '2px solid rgba(255,255,255,1)',
      zIndex: 4,
      borderRadius: '50%',
    };
  });

  return {
    badgeStyle,
  };
}