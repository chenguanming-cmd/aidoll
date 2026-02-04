import { computed } from 'vue';

export function useState(props: { name: string }) {
  const characterName = computed(() => props.name);

  return {
    characterName,
  };
}