<template>
  <div :style="containerStyle">
    <P_99_C_28 :modelValue="store.searchKeyword" @update:modelValue="store.setSearchKeyword" />
    <P_99_C_29 @click="handleSearch" />
  </div>
</template>
<script lang="ts" setup>
import { useS99_6Store } from '@/U4_stores/S_106/S_99_6';
import { useComponentStyles } from './P_99_C_27_inside_UI';
import P_99_C_28 from '../P_99_C_28/P_99_C_28.vue';
import P_99_C_29 from '../P_99_C_29/P_99_C_29.vue';
const store = useS99_6Store();
const { containerStyle } = useComponentStyles({} as any);
const handleSearch = () => {
  store.runSearch();
};
</script>