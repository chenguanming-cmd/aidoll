<template>
  <div class="page-container">
    <div class="page-p16" :style="pageStyle">
      <P_16_C_9 src="/static/images/P_16/P_16_E_9.png" />
      
      <P_16_C_11 label="VIP" />
      
	  <P_99_C_30 />
      <P_99_C_1 :visible="true" />

      <P_16_C_1
        class="package-list-container"
        direction="vertical"
        :packages="packages"
        :selected-package-id="selectedPackageId"
        @select="handlePackageSelect"
      />

      <P_16_C_10
        v-if="selectedPackageId"
        :package-id="selectedPackageId"
        :loading="isPurchasing"
      />

      <div v-if="isLoading" class="loading-overlay">Loading...</div>
      <div v-if="error" class="error-message">{{ error }}</div>
      <P_99_C_11 />
      <P_99_C_16 />
    </div>
  </div>
</template>

<script lang="ts" setup>
import { onMounted, computed } from 'vue';
import { useViewportScaler } from '../U7_utils/Z_1';
// [修正] 引用路径指向 S_101
import { useS16_1Store } from '../U4_stores/S_101/S_16_1'; 

// 子组件引用
import P_16_C_1 from '../U2_components/P_16/P_16_C_1/P_16_C_1.vue';
import P_16_C_9 from '../U2_components/P_16/P_16_C_9/P_16_C_9.vue';
import P_16_C_10 from '../U2_components/P_16/P_16_C_10/P_16_C_10.vue';
import P_16_C_11 from '../U2_components/P_16/P_16_C_11/P_16_C_11.vue';
import P_99_C_30 from '../U2_components/P_99/P_99_C_30/P_99_C_30.vue';
import P_99_C_1 from '../U2_components/P_99/P_99_C_1/P_99_C_1.vue';
import P_99_C_11 from '../U2_components/P_99/P_99_C_11/P_99_C_11.vue';
import P_99_C_16 from '../U2_components/P_99/P_99_C_16/P_99_C_16.vue';

// [FID_P16_005] 页面适配工具
const { pageStyle } = useViewportScaler(440, 956);

// Store 初始化
const store = useS16_1Store();

// [FID_P16_001] 数据源：套餐列表
const packages = computed(() => store.packages);
// [FID_P16_002] 状态：当前选中ID
const selectedPackageId = computed(() => store.selectedPackageId);
// [FID_P16_003] 状态：加载中
const isLoading = computed(() => store.isLoading);
// [FID_P16_004] 状态：错误信息
const error = computed(() => store.error);

const isPurchasing = computed(() => store.isPurchasing);

// 初始化数据
onMounted(() => {
  store.loadPackages();
});

// 点击事件: 更新 Store 中的选中状态
const handlePackageSelect = (payload: { packageId: string }) => {
  store.selectPackage(payload.packageId);
};
</script>

<style scoped>
.page-container {
  width: 100vw;
  height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: #000;
}

.page-p16 {
  position: relative;
  width: 440px;
  height: 956px;
  overflow: hidden;
}

.package-list-container {
  position: absolute;
  top: 250px;
  left: 30px;
  right: 30px;
  z-index: 2;
}

.loading-overlay, .error-message {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  color: white;
  background-color: rgba(0, 0, 0, 0.7);
  padding: 20px;
  border-radius: 10px;
  z-index: 10;
}

.error-message {
  color: red;
}
</style>
