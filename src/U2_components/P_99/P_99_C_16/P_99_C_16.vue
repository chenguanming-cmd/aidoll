<template>
  <div v-if="store.visible" class="dialog-overlay" @click.self="handleClose">
    <div :style="componentStyle" class="dialog-container">
      <P_99_C_18 :title="store.title" />
      <P_99_C_19 :imageUrl="store.imageUrl" v-if="store.imageUrl" />
      <P_99_C_17 :text="store.buttonText" @click="handleAction" />
    </div>
  </div>
</template>
<script lang="ts" setup>
import { useS99_3Store } from '@/U4_stores/S_106/S_99_3';
import { useComponentStyles } from './P_99_C_16_inside_UI';
import P_99_C_17 from '../P_99_C_17/P_99_C_17.vue';
import P_99_C_18 from '../P_99_C_18/P_99_C_18.vue';
import P_99_C_19 from '../P_99_C_19/P_99_C_19.vue';
const store = useS99_3Store();
const { componentStyle } = useComponentStyles({} as any);
const handleAction = () => {
  store.handleSysAction();
};
const handleClose = () => {
  store.closeSysDialog();
};
</script>
