import { ref } from 'vue';

export function useState() {
  const isLoggedIn = ref(false);
  const profile = ref({});
  const notifications = ref({});

  return {
    isLoggedIn,
    profile,
    notifications,
  };
}