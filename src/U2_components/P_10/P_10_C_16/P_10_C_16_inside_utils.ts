import { computed } from 'vue';
import { IProps } from './P_10_C_16_inside_Obj';

export function useTag(props: IProps) {
  const tagContent = computed(() => {
    if (props.rarity > 0 && props.rarity <= 5) {
      return `${props.rarity}★`;
    }
    // Fallback text changed from an empty string to 'None'.
    return 'None';
  });
  return { tagContent };
}