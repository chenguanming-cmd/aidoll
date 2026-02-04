import { computed, ref } from 'vue';
import type { IProps } from './P_6_C_3_inside_Obj';

export function useControl(props: IProps) {
  const levelText = computed(() => `Level.${props.level}`);
  const chars = computed(() => Array.from(levelText.value));

  // 由父 .vue 在“到达中心后”再手动 animKey++，以保证先放大再播入场动画
  const animKey = ref(0);

  return { levelText, chars, animKey };
}
