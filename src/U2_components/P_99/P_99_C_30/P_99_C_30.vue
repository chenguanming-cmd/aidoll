<template>
  <div :style="containerStyle">
    <img :src="diamondIconPath" :style="diamondIconStyle" />
    <img :src="energyIconPath" :style="energyIconStyle" />
    <P_99_C_31 :count="assetsStore.diamondCount" @click="goToRecharge" />
    <P_99_C_32 :count="assetsStore.energyCount" />
    <P_99_C_33 v-if="topBarStore.showHomeButton" @click="goHome" />
  </div>
</template>
<script lang="ts" setup>
import { onMounted } from 'vue';
import { onShow } from '@dcloudio/uni-app'; // 引入 uni-app 生命周期
import { useS99_2Store } from '@/U4_stores/S_106/S_99_2';
import { useS99_7Store } from '@/U4_stores/S_106/S_99_7'; // 引入顶栏状态 Store
import { useComponentStyles } from './P_99_C_30_inside_UI';
import { useAssets } from './P_99_C_30_U6_assets';
import { appNavigate } from '@/U5_router/U5_router';
import P_99_C_31 from '../P_99_C_31/P_99_C_31.vue';
import P_99_C_32 from '../P_99_C_32/P_99_C_32.vue';
import P_99_C_33 from '../P_99_C_33/P_99_C_33.vue';
// 定义 Props (虽然大部分数据走 Store，但保留 Props 定义以防由父级透传)
const props = defineProps<{ showHomeButton?: boolean }>();
const assetsStore = useS99_2Store();
const topBarStore = useS99_7Store();
const { containerStyle, energyIconStyle, diamondIconStyle } = useComponentStyles();
const { energyIconPath, diamondIconPath } = useAssets();
onMounted(() => {
  assetsStore.initAssets();
});
// 每次页面显示时，检查路由状态以决定是否显示 Home 按钮
onShow(() => {
  topBarStore.checkRouteStatus();
  // 也可以在这里刷新资产
  assetsStore.initAssets();
});
const goToRecharge = () => appNavigate('P_16');
const goHome = () => appNavigate('P_1');
</script>