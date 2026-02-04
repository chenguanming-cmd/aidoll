<template>
  <div v-if="store.visible" :style="overlayStyle" @click.self="handleClose">
    <div :style="dialogStyle">
      <P_99_C_41 :src="store.rewardData.animationUrl" />
      <P_99_C_40 :src="store.rewardData.imageUrl" />
      <P_99_C_35 :title="store.rewardData.title" />
      <P_99_C_36 :subtitle="store.rewardData.subtitle" />
      <P_99_C_37 :level="Number(store.rewardData.level)" />
      <P_99_C_38 :description="store.rewardData.description" />
      <P_99_C_39 text="Claim" @click="handleClose" />
    </div>
  </div>
</template>
<script lang="ts" setup>
import { useS99_8Store } from '@/U4_stores/S_106/S_99_8';
import { useComponentStyles } from './P_99_C_34_inside_UI';
import P_99_C_35 from '../P_99_C_35/P_99_C_35.vue';
import P_99_C_36 from '../P_99_C_36/P_99_C_36.vue';
import P_99_C_37 from '../P_99_C_37/P_99_C_37.vue';
import P_99_C_38 from '../P_99_C_38/P_99_C_38.vue';
import P_99_C_39 from '../P_99_C_39/P_99_C_39.vue';
import P_99_C_40 from '../P_99_C_40/P_99_C_40.vue';
import P_99_C_41 from '../P_99_C_41/P_99_C_41.vue';
const store = useS99_8Store();
const { overlayStyle, dialogStyle } = useComponentStyles();
const handleClose = () => {
  store.closeRewardDialog();
};
</script>