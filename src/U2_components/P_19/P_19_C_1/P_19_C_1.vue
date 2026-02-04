<template>
  <div :style="containerStyle">
    <!-- 背景图 -->
    <img
      :src="cardBackgroundPath"
      alt="Card Background"
      :style="cardBackgroundStyle"
    />
    <!-- 主图：始终挂载，内部会根据状态显示 Loading/Error -->
    <P_19_C_3 
      :src="props.shareData.imageUrl"
    />
    <!-- 二维码：始终挂载，内部会根据状态显示 Loading/Error -->
    <P_19_C_2 
      :url="props.shareData.qrCodeUrl"
    />
    <!-- 奖励文字 -->
    <P_19_C_4 
      :reward-text="props.shareData.rewardText"
    />
    <!-- logo -->
    <img
      :src="logoPath"
      alt="Logo"
      :style="logoStyle"
    />
  </div>
</template>
<script lang="ts" setup>
import { IProps } from './P_19_C_1_inside_Obj';
import { useComponentStyles, useLibraryComponent } from './P_19_C_1_inside_utils';
import { logoPath, cardBackgroundPath } from './P_19_C_1_U6_assets';
// Import child components
import P_19_C_2 from '../P_19_C_2/P_19_C_2.vue';
import P_19_C_3 from '../P_19_C_3/P_19_C_3.vue';
import P_19_C_4 from '../P_19_C_4/P_19_C_4.vue';
const props = defineProps<IProps>();
const { logoStyle, cardBackgroundStyle } = useComponentStyles(props);
const { containerStyle } = useLibraryComponent(props);
</script>
