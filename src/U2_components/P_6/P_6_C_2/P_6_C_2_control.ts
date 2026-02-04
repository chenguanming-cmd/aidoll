import { computed, ref, watch } from 'vue';
import type { IProps } from './P_6_C_2_inside_Obj';

export function useControl(props: IProps) {
  const name = computed(() => props.name);

  // 逐字数组（支持多字节字符）
  const chars = computed(() => Array.from(name.value || ''));

  // 用 key 强制重建节点，名称变化时自动重放动画
  const animKey = ref(0);
  watch(() => props.name, () => { animKey.value++; });

  return { name, chars, animKey };
}
