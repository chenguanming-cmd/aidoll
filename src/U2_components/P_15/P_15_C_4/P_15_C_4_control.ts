import { computed } from 'vue';
import { IProps } from './P_15_C_4_inside_Obj';
import { defaultIconPath } from './P_15_C_4_U6_assets';

export function useControl(props: IProps) {
  // [FID_P15_C4_003] Logic: Determine Image Source
  const imageSource = computed(() => {
    return props.iconSrc || defaultIconPath;
  });
  return { imageSource };
}