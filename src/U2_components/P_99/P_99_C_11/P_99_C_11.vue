<template>
  <div v-if="store.assetToastVisible" class="dialog-overlay">
    <div :style="componentStyle" class="dialog-container">
      <P_99_C_13 :title="store.assetToastTitle" />
      <P_99_C_14 :imageUrl="store.assetToastImage" />
      <P_99_C_15 :description="store.assetToastDescription" />
      <P_99_C_12 text="Got it" @click="handleClose" />
    </div>
  </div>
</template>
<script lang="ts" setup>
import { useS99_2Store } from '@/U4_stores/S_106/S_99_2';
import { useComponentStyles } from './P_99_C_11_inside_UI';
import P_99_C_12 from '../P_99_C_12/P_99_C_12.vue';
import P_99_C_13 from '../P_99_C_13/P_99_C_13.vue';
import P_99_C_14 from '../P_99_C_14/P_99_C_14.vue';
import P_99_C_15 from '../P_99_C_15/P_99_C_15.vue';
const store = useS99_2Store();
// 假装有一个空的props接口以兼容原有样式逻辑调用
const { componentStyle } = useComponentStyles({} as any);
const handleClose = () => {
  store.closeAssetToast();
};
</script>