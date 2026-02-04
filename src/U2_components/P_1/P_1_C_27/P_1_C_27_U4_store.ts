// P_1_C_27_U4_store.ts
import { ref, computed } from 'vue';
import { UserState } from './P_1_C_27_inside_State';
import { getCharacterList } from './P_1_C_27_U9_domain';

// This is a mock store implementation using Vue's reactivity system.
// In a real application, this would likely be a Pinia or Vuex store.
const storeState = ref<UserState>({
  isLoggedIn: false,
  profile: null,
  notifications: null,
  characters: [],
});

const actions = {
  fetchUserData: async () => { /* implementation */ },
  fetchUserNotifications: async () => { /* implementation */ },
  logout: async () => { /* implementation */ },
  // Action to fetch character list and update the store state
  getCharacterList: async () => {
    storeState.value.characters = await getCharacterList();
  },
};

export function useCharacterStore() {
  return {
    state: computed(() => storeState.value),
    actions,
  };
}