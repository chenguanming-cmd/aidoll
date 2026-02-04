import { computed } from 'vue';

import { IProps } from './P_11_C_3_inside_Obj';



export function useDataDistribution(props: IProps) {

  const isStatic = computed(() => props.collectibleData?.type === 'static');

  const isAnimated = computed(() => props.collectibleData?.type === 'animated');

  const assetUrl = computed(() => props.collectibleData?.assetUrl || '');

  const stickerUrl = computed(() => props.collectibleData?.stickerUrl || '');

  const logoUrl = computed(() => props.collectibleData?.logoUrl || '');

  const rarity = computed(() => props.collectibleData?.rarity || 0);

  const description = computed(() => props.collectibleData?.description || '');

  const characterName = computed(() => props.collectibleData?.characterName || '');



  return {

    isStatic,

    isAnimated,

    assetUrl,

    stickerUrl,

    logoUrl,

    rarity,

    description,

    characterName,

  };

}