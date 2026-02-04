// U2_components/P_21/P_21_C_6/P_21_C_6_U4_store.ts
import { useGameStore } from '@/U4_stores/S_108';

/**
 * A composable that provides access to the main game store.
 * This keeps the component's setup script clean.
 */
export function useP21C6Store() {
  const gameStore = useGameStore();
  return gameStore;
}