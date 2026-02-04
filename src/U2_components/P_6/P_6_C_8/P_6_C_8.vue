<template>
  <div :style="containerStyle">
    <!-- 图片组件（固定图标） -->
    <P_6_C_10 />
    <!-- 进度条 + 获得值提示 -->
    <P_6_C_9 :value="giftPercentValue" />
    <P_6_C_11 v-if="giftValueGainedValue > 0" :value="giftValueGainedValue" />
  </div>
</template>
<script lang="ts" setup>
import { onMounted, watch } from 'vue';
import { useControl } from './P_6_C_8_control';
import { useUI } from './P_6_C_8_inside_UI';
import type { IProps } from './P_6_C_8_inside_Obj';
import P_6_C_9 from '../P_6_C_9/P_6_C_9.vue';
import P_6_C_10 from '../P_6_C_10/P_6_C_10.vue';
import P_6_C_11 from '../P_6_C_11/P_6_C_11.vue';
const props = defineProps<IProps>();
const emit = defineEmits<{ (e: 'gift-full'): void }>();
const { giftPercentValue, giftValueGainedValue, isBoostActive } = useControl(props, emit);
const { containerStyle } = useUI(props, isBoostActive);
/** ===== 日志区域：挂载 & 变化监控 ===== */
onMounted(() => {
  console.log(
    '[P_6_C_8] mounted: percent=%d, gained=%d, boost=%o',
    giftPercentValue.value,
    giftValueGainedValue.value,
    isBoostActive.value
  );
});
watch(giftPercentValue, (n, o) => {
  console.log('[P_6_C_8] percent: %o → %o', o, n);
});
watch(giftValueGainedValue, (n, o) => {
  console.log('[P_6_C_8] gained: %o → %o', o, n);
});
watch(isBoostActive, (n, o) => {
  console.log('[P_6_C_8] boost: %o → %o', o, n);
});
/** ===== 日志区域结束 ===== */
</script>
