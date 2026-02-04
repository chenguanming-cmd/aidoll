<template>
  <div v-if="store.visible" :style="dialogOverlayStyle">
    <div :style="dialogContentStyle">
      <P_99_C_43 :imageUrl="store.imageUrl" />
      <P_99_C_44 :description="store.description" />
      <P_99_C_45 text="OK" @click="handleClose" />
      <P_99_C_46 @click="handleClose" />
    </div>
  </div>
</template>
<script lang="ts" setup>
import { useS99_9Store } from '@/U4_stores/S_106/S_99_9';
import { useDialogStyles } from './P_99_C_42_inside_UI';
import P_99_C_43 from '../P_99_C_43/P_99_C_43.vue';
import P_99_C_44 from '../P_99_C_44/P_99_C_44.vue';
import P_99_C_45 from '../P_99_C_45/P_99_C_45.vue';
import P_99_C_46 from '../P_99_C_46/P_99_C_46.vue';
const store = useS99_9Store();
const { dialogOverlayStyle, dialogContentStyle } = useDialogStyles();
const handleClose = () => {
  store.closeCommonDialog();
};
</script>