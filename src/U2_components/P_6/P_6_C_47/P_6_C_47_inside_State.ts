import { ref } from 'vue';

export function useState() {
  const isBoostActive = ref(false); // 与 C4 同名同义
  return { isBoostActive };
}
