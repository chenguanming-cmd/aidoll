import { computed } from 'vue'
import { useUserStore as usePiniaUserStore } from '@/U4_stores/user'

export function useUserStore() {
  const store = usePiniaUserStore()

  const isLoggedIn = computed(() => store.isLoggedIn)
  const profile = computed(() => store.profile)
  const notifications = computed(() => store.notifications)

  const fetchUserData = () => store.fetchUserData()
  const fetchUserNotifications = () => store.fetchUserNotifications()
  const logout = () => store.logout()

  return {
    isLoggedIn,
    profile,
    notifications,
    fetchUserData,
    fetchUserNotifications,
    logout,
  }
}
