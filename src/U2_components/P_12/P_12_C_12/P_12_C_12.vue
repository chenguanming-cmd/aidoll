<template>
  <div :style="componentStyle">
    <img :src="iconSrc" :style="iconStyle" alt="Currency Icon" />
    <P_12_C_13 :value="props.priceData.amount" :style="priceTextStyle" />
  </div>
</template>
<script lang="ts" setup>
import P_12_C_13 from '../P_12_C_13/P_12_C_13.vue';
import { IProps } from './P_12_C_12_inside_Obj';
import { useComponentStyles } from './P_12_C_12_inside_UI';
import { usePriceDisplay } from './P_12_C_12_inside_utils';
const props = defineProps<IProps>();
const { componentStyle, priceTextStyle, iconStyle } = useComponentStyles(props);
const { iconSrc } = usePriceDisplay(props);
</script>