<template>
  <div class="page-container">
    <div class="content-wrapper" :style="pageStyle">
      <P_17_C_17 :src="pageBackgroundPath" />
      
      <P_17_C_1 
        v-if="goldMembership"
        :membership-data="goldMembership" 
        :is-selected="selectedMembershipId === goldMembership.id"
        @select="handleMembershipSelect" 
      />

      <P_17_C_8 
        v-if="silverMembership"
        :membership-data="silverMembership"
        :is-selected="selectedMembershipId === silverMembership.id"
        @select="handleMembershipSelect"
      />

      <P_17_C_14 
        @click="handlePurchase" 
        :disabled="!selectedMembershipId || isPurchasing" 
      />

      <P_17_C_15 @click="handleShowBenefits" />

      <P_17_C_16 />
      
      <P_99_C_30 />
	  <P_99_C_1 :visible="true" />
      
      <P_17_C_18 
        :visible="isBenefitsPopupVisible" 
        @close="handleCloseBenefits" 
      />
    </div>
  </div>
</template>

<script lang="ts" setup>
import { onMounted, computed } from 'vue';
import { useViewportScaler } from '../U7_utils/Z_1'; 
// 引入 Stores
import { useS17_1Store } from '../U4_stores/S_101/S_17_1';
import { useS17_2Store } from '../U4_stores/S_101/S_17_2';

// 组件引入
import P_17_C_1 from '../U2_components/P_17/P_17_C_1/P_17_C_1.vue';
import P_17_C_8 from '../U2_components/P_17/P_17_C_8/P_17_C_8.vue';
import P_17_C_14 from '../U2_components/P_17/P_17_C_14/P_17_C_14.vue';
import P_17_C_15 from '../U2_components/P_17/P_17_C_15/P_17_C_15.vue';
import P_17_C_16 from '../U2_components/P_17/P_17_C_16/P_17_C_16.vue';
import P_17_C_17 from '../U2_components/P_17/P_17_C_17/P_17_C_17.vue';
import P_17_C_18 from '../U2_components/P_17/P_17_C_18/P_17_C_18.vue';
import P_99_C_30 from '../U2_components/P_99/P_99_C_30/P_99_C_30.vue';
import P_99_C_1 from '../U2_components/P_99/P_99_C_1/P_99_C_1.vue';

// [FID_P17_005]
const { pageStyle } = useViewportScaler(440, 956);

// Store 初始化
const s17_1_Store = useS17_1Store();
const s17_2_Store = useS17_2Store();

// [FID_P17_001]
const goldMembership = computed(() => s17_1_Store.goldMembership);
// [FID_P17_002]
const silverMembership = computed(() => s17_1_Store.silverMembership);
// [FID_P17_003]
const selectedMembershipId = computed(() => s17_1_Store.selectedMembershipId);
const isPurchasing = computed(() => s17_1_Store.isPurchasing);

// [FID_P17_004]
const isBenefitsPopupVisible = computed(() => s17_2_Store.isBenefitsPopupVisible);

// [FID_P17_006]
const pageBackgroundPath = '/static/images/P_17/P_17_E_17.png';

onMounted(() => {
  // 加载 API 数据
  s17_1_Store.loadMemberships();
});

// 事件处理
const handleMembershipSelect = (payload: { membershipId: string }) => {
  s17_1_Store.selectMembership(payload.membershipId);
};

const handlePurchase = () => {
  s17_1_Store.purchaseMembership();
};

const handleShowBenefits = () => {
  s17_2_Store.showBenefits();
};

const handleCloseBenefits = () => {
  s17_2_Store.hideBenefits();
};
</script>

<style scoped>
.page-container {
  width: 100vw;
  height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
}

.content-wrapper {
  position: relative;
  width: 451px;
  height: 876px;
  overflow: hidden;
}
</style>