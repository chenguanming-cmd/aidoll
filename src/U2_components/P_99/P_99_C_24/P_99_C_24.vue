<template>
  <div v-if="store.visible" :style="overlayStyle">
    <div :style="dialogStyle">
      <p :style="textStyle">You don't have enough diamonds.</p>
      <img :src="dialogImageUrl" :style="imageStyle" />
      <div :style="buttonsContainerStyle">
        <P_99_C_26 text="Cancel" @click="handleCancel" />
        <P_99_C_25 text="Buy" @click="handleBuy" />
      </div>
    </div>
  </div>
</template>
<script lang="ts" setup>
import { useS99_5Store } from '@/U4_stores/S_106/S_99_5';
import { useComponentStyles } from './P_99_C_24_inside_UI';
import { dialogImageUrl } from './P_99_C_24_U6_assets';
import { appNavigate } from '@/U5_router/U5_router';
import P_99_C_25 from '../P_99_C_25/P_99_C_25.vue';
import P_99_C_26 from '../P_99_C_26/P_99_C_26.vue';
const store = useS99_5Store();
const { overlayStyle, dialogStyle, imageStyle, textStyle, buttonsContainerStyle } = useComponentStyles({} as any);
const handleCancel = () => {
  store.closeLowDiamondDialog();
};
const handleBuy = () => {
  store.closeLowDiamondDialog();
  appNavigate('P_16'); // 跳转充值
};
</script>
