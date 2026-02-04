<template>
  <div class="page-container">
    <div class="content-wrapper" :style="pageStyle">
      <P_5_C_7 src="/static/images/P_5/P_5_E_7.png" />

      <div :style="elementStyles.P_5_E_8"></div>
      <div :style="elementStyles.P_5_E_9"></div>

      <P_5_C_1 :title="scriptTitle" />
      
      <P_5_C_2 :title="selectedActTitle" />
      
      <P_5_C_4 />

      <P_5_C_3 label="Start" @click="handleStartClick" />
      
      <P_5_C_5 label="Reselect" @click="handleReselectClick" />
      
      <P_5_C_6 label="Branch" :branchId="currentBranchId" @click="handleBranchClick" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted, computed, CSSProperties } from 'vue';
import { useViewportScaler } from '../U7_utils/Z_1';
// Store
import { useS5_1Store } from '@/U4_stores/S_104/S_5_1';

// Components
import P_5_C_1 from '../U2_components/P_5/P_5_C_1/P_5_C_1.vue';
import P_5_C_2 from '../U2_components/P_5/P_5_C_2/P_5_C_2.vue';
import P_5_C_3 from '../U2_components/P_5/P_5_C_3/P_5_C_3.vue';
import P_5_C_4 from '../U2_components/P_5/P_5_C_4/P_5_C_4.vue';
import P_5_C_5 from '../U2_components/P_5/P_5_C_5/P_5_C_5.vue';
import P_5_C_6 from '../U2_components/P_5/P_5_C_6/P_5_C_6.vue';
import P_5_C_7 from '../U2_components/P_5/P_5_C_7/P_5_C_7.vue';

const { pageStyle } = useViewportScaler(440, 956);
const store = useS5_1Store();

// --- 状态映射 (Map State to FIDs) ---

// [FID_P5_001]
const scriptTitle = computed(() => store.scriptTitle);

// [FID_P5_002]
const selectedActTitle = computed(() => store.selectedActTitle || 'Loading...');

// [FID_P5_003]
const currentBranchId = computed(() => store.currentBranchId);

// [FID_P5_004] 页面级静态 UI 配置 (Local Definition)
const elementStyles: Record<string, CSSProperties> = {
  P_5_E_8: { 
    position: 'absolute', 
    left: '0px', 
    top: '0px', 
    width: '100%', 
    height: '330px', 
    background: 'linear-gradient(180deg, rgba(0,0,0,1) 0%, rgba(0,0,0,0) 100%)', 
    zIndex: 3 
  },
  P_5_E_9: { 
    position: 'absolute', 
    left: '0px', 
    top: '626px', 
    width: '100%', 
    height: '330px', 
    background: 'linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(0,0,0,1) 100%)', 
    zIndex: 3 
  },
};

// --- 事件处理 (Delegate to Store) ---

onMounted(() => {
    store.initPageData();
});

const handleStartClick = () => {
    store.startScenario();
};

const handleReselectClick = () => {
    store.reselect();
};

const handleBranchClick = () => {
    store.startAtBranch();
};
</script>

<style scoped>
.page-container {
  position: absolute;
  top: 0; left: 0; right: 0; bottom: 0;
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: #000;
}
.content-wrapper {
  position: relative;
  width: 440px;
  height: 956px;
  overflow: hidden;
}
</style>