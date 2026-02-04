import { computed } from 'vue';
import { IProps } from './P_12_C_10_inside_Obj';
import { rewardAvatarPlaceholder } from './P_12_C_10_U6_assets';

export function useAvatarData(props: IProps) {
  // 确保 props.itemData 存在
  const imageSrc = computed(() => props.itemData?.src);
  
  // 导出占位图以便模板使用
  const placeholderImage = computed(() => rewardAvatarPlaceholder);

  return { imageSrc, placeholderImage };
}