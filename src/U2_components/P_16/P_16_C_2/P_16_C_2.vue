<template>
  <div :style="componentStyle" :class="cardClasses" @click="handleSelect">
    <P_16_C_3 :is-selected="props.isSelected" />
    <P_16_C_4 :is-selected="props.isSelected" />
    <P_16_C_5 
      :price="formatPrice(packageData.price)" 
      :is-selected="props.isSelected" 
    />
    <P_16_C_6 
      :amount="packageData.diamondAmount || 0" 
      :is-selected="props.isSelected" 
    />
    <P_16_C_7 :is-selected="props.isSelected" />
    <P_16_C_8 
      :gif-url="packageData.gifUrl" 
      :is-selected="props.isSelected" 
    />
  </div>
</template>
<script lang="ts" setup>
import { IProps, IEmits } from './P_16_C_2_inside_Obj';
import { useControl } from './P_16_C_2_control';
import { useComponentStyles } from './P_16_C_2_inside_UI';
import { useCard } from './P_16_C_2_inside_utils';
import { formatPrice } from './P_16_C_2_U7_utils';
import P_16_C_3 from '../P_16_C_3/P_16_C_3.vue';
import P_16_C_4 from '../P_16_C_4/P_16_C_4.vue';
import P_16_C_5 from '../P_16_C_5/P_16_C_5.vue';
import P_16_C_6 from '../P_16_C_6/P_16_C_6.vue';
import P_16_C_7 from '../P_16_C_7/P_16_C_7.vue';
import P_16_C_8 from '../P_16_C_8/P_16_C_8.vue';
// [FID_P16_C2_001, FID_P16_C2_002]
const props = defineProps<IProps>();
const emit = defineEmits<IEmits>();
const { handleSelect } = useControl(props, emit);
const { componentStyle } = useComponentStyles();
const { cardClasses } = useCard(props);
</script>