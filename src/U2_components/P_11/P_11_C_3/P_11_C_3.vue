<template>
  <div :style="componentStyle">
    <P_11_C_4 v-if="isStatic" :src="assetUrl" />
    <P_11_C_5 v-if="isAnimated" :src="assetUrl" />
    <P_11_C_6 :logoUrl="logoUrl" />
    <P_11_C_7 :stickerUrl="stickerUrl" />
    <P_11_C_8 />
    <P_11_C_9 :rarity="rarity" />
    <P_11_C_10 :description="description" />
    <P_11_C_11 :characterName="characterName" />
  </div>
</template>

<script lang="ts" setup>
import { IProps } from './P_11_C_3_inside_Obj';
import { useControl } from './P_11_C_3_control';
import { useComponentStyles } from './P_11_C_3_inside_UI';
import { useDataDistribution } from './P_11_C_3_inside_utils';
import P_11_C_4 from '../P_11_C_4/P_11_C_4.vue';
import P_11_C_5 from '../P_11_C_5/P_11_C_5.vue';
import P_11_C_6 from '../P_11_C_6/P_11_C_6.vue';
import P_11_C_7 from '../P_11_C_7/P_11_C_7.vue';
import P_11_C_8 from '../P_11_C_8/P_11_C_8.vue';
import P_11_C_9 from '../P_11_C_9/P_11_C_9.vue';
import P_11_C_10 from '../P_11_C_10/P_11_C_10.vue';
import P_11_C_11 from '../P_11_C_11/P_11_C_11.vue';

const props = defineProps<IProps>();
useControl(props);
const { componentStyle } = useComponentStyles(props);
const {
  isStatic,
  isAnimated,
  assetUrl,
  stickerUrl,
  logoUrl,
  rarity,
  description,
  characterName,
} = useDataDistribution(props);
</script>
