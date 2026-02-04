import { computed } from 'vue';
import { IProps } from './P_4_C_2_inside_Obj';

export function useControl(props: IProps) {
  // [FID_P4_C2_003] 计算当前激活的角色集 (UI Logic)
  // 这是组件内部显示逻辑，不需要走 Store
  const activeCharacterSet = computed(() => {
    if (props.characterSets && props.characterSets.length > props.currentIndex) {
      return props.characterSets[props.currentIndex];
    }
    return null;
  });

  return {
    activeCharacterSet,
  };
}