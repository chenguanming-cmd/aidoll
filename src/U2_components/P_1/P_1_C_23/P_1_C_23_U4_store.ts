import { computed } from 'vue';
import { useUserStore } from '@/U4_stores/user';
import { useCharactersStore } from '@/U4_stores/characters';

export function useStore() {
  const userStore = useUserStore();
  const charactersStore = useCharactersStore();

  return {
    // State and actions from user store
    isLoggedIn: computed(() => userStore.isLoggedIn),
    profile: computed(() => userStore.profile),
    notifications: computed(() => userStore.notifications),
    fetchUserData: userStore.fetchUserData,
    fetchUserNotifications: userStore.fetchUserNotifications,
    logout: userStore.logout,

    // State and actions from characters store
    characters: computed(() => charactersStore.characters),
    setCharacters: charactersStore.setCharacters,
  };
}