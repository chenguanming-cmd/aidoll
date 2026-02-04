import { computed } from 'vue';
import { IProps } from './P_12_C_12_inside_Obj';
import { currencyIcons } from './P_12_C_12_U6_assets';

export function usePriceDisplay(props: IProps) {
  const iconSrc = computed(() => currencyIcons[props.priceData.currency]);
  return { iconSrc };
}