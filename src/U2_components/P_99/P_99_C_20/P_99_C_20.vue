<template>
  <div v-if="store.visible" :style="overlayStyle">
    <div :style="dialogStyle">
      <P_99_C_48 @click="handleClose" />
      <P_99_C_22 :title="store.title" />
      <P_99_C_23 :imageUrl="store.imageUrl" />
      <P_99_C_21 :buttonText="store.buttonText" @click="handleAction" />
    </div>
  </div>
</template>
<script lang="ts" setup>
import { useS99_4Store } from '@/U4_stores/S_106/S_99_4';
import { useComponentStyles } from './P_99_C_20_inside_UI';
import { appNavigate } from '@/U5_router/U5_router';
import P_99_C_21 from '../P_99_C_21/P_99_C_21.vue';
import P_99_C_22 from '../P_99_C_22/P_99_C_22.vue';
import P_99_C_23 from '../P_99_C_23/P_99_C_23.vue';
import P_99_C_48 from '../P_99_C_48/P_99_C_48.vue';
const store = useS99_4Store();
const { overlayStyle, dialogStyle } = useComponentStyles({} as any);
const handleClose = () => {
  store.closeUnlockDialog();
};
const handleAction = () => {
  if (store.unlockType === 'membership') {
    appNavigate('P_17'); // 跳转会员
  } else {
    appNavigate('P_7'); // 跳转剧情
  }
  store.closeUnlockDialog();
};
</script>
