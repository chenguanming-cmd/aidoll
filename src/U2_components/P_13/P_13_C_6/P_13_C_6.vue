<template>
  <img :src="iconPath" alt="System Icon" :style="iconStyle" />
</template>
<script lang="ts" setup>
import { reactive, CSSProperties } from 'vue';
import { iconPath } from './P_13_C_6_U6_assets';
import { IProps } from './P_13_C_6_inside_Obj';
// FID_P13_C6_002
const props = defineProps<IProps>();
// FID_P13_C6_001
const iconStyle = reactive<CSSProperties>({
  width: '58px',
  height: '58px',
  borderRadius: '50%',
});
</script>