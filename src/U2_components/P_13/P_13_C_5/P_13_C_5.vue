<template>
  <img :src="iconPath" alt="Activity Icon" :style="iconStyle" />
</template>
<script lang="ts" setup>
import { reactive, CSSProperties } from 'vue';
import { iconPath } from './P_13_C_5_U6_assets';
import { IProps } from './P_13_C_5_inside_Obj';
// FID_P13_C5_002: messageType (备用，实际由 P_13_C_2 的 v-if 控制)
const props = defineProps<IProps>();
// FID_P13_C5_001: iconPath 引用自 Assets
const iconStyle = reactive<CSSProperties>({
  width: '58px',
  height: '58px',
  borderRadius: '0%',
});
</script>