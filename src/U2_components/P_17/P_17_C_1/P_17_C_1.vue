<template>
  <div @click="handleClick">
    <P_17_C_2 :isSelected="isSelected" />
    <P_17_C_3 :price="membershipData.price" />
    <P_17_C_4 :duration="membershipData.duration" />
    <P_17_C_5 :name="membershipData.name" />
    <P_17_C_6 :description="membershipData.description" />
    <P_17_C_7 :isSelected="isSelected" />
    <img :src="crownIconSrc" :style="crownIconStyle" alt="金卡皇冠icon" />
  </div>
</template>
<script lang="ts" setup>
import { IProps } from './P_17_C_1_inside_Obj';
import { useControl } from './P_17_C_1_control';
import P_17_C_2 from '../P_17_C_2/P_17_C_2.vue';
import P_17_C_3 from '../P_17_C_3/P_17_C_3.vue';
import P_17_C_4 from '../P_17_C_4/P_17_C_4.vue';
import P_17_C_5 from '../P_17_C_5/P_17_C_5.vue';
import P_17_C_6 from '../P_17_C_6/P_17_C_6.vue';
import P_17_C_7 from '../P_17_C_7/P_17_C_7.vue';
// [FID_P17_C1_001, FID_P17_C1_002]
const props = defineProps<IProps>();
const emit = defineEmits(['select']);
const { 
  handleClick, 
  crownIconSrc, 
  crownIconStyle 
} = useControl(props, emit);
</script>