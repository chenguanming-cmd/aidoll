import { computed } from 'vue';
import { useStatistic } from './P_1_C_7_U7_utils';
import { useUserStore } from './P_1_C_7_U4_store'; // Assumes store is here

// Remove props from the function signature as they are no longer needed for count
export function useControl() { 
  const userStore = useUserStore();

  // The count is now a computed property that reactively reads from the store
  const countFromStore = computed(() => userStore.diamondCount);

  const { displayValue } = useStatistic(
    countFromStore, // Use the reactive value from the store
    {
      groupSeparator: ',',
      precision: 0,
    }
  );

  const formattedCount = computed(() => `: ${displayValue.value}`);

  return {
    formattedCount,
  };
}