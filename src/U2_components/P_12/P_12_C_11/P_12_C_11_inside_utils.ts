import { computed } from 'vue';

import { IProps } from './P_12_C_11_inside_Obj';



export function useAvatarData(props: IProps) {

  const imageSrc = computed(() => props.itemData.src);



  const priceText = computed(() => {

    if (props.itemData.priceData) {

      // Basic price formatting, can be expanded

      return `${props.itemData.priceData.amount} ${props.itemData.priceData.currency}`;

    }

    return '';

  });



  return {

    imageSrc,

    priceText,

  };

}