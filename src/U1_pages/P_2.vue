<template>
  <div class="page-container">
    <div class="content-wrapper" :style="pageStyle">
      <P_2_C_1 :src="backgroundImageUrl" />
      
      <P_2_C_2 :percentage="loadingProgress" />
      
      <div class="loading-text">{{ displayLoadingText }}</div>
      
      <P_2_C_3 :title="currentDisplayTitle" :error="hasLoadError" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted, reactive, computed } from 'vue';
import { useViewportScaler } from '../U7_utils/Z_1';
import { dispatch } from '@/U9_domain/DC/core/EventDispatcher';
import { getDefaultContext } from '@/U9_domain/DC/core/ContextProvider';
// Store
import { useS3_1Store } from '../U4_stores/S_104/S_3_1';

// Components
import P_2_C_1 from '../U2_components/P_2/P_2_C_1/P_2_C_1.vue';
import P_2_C_2 from '../U2_components/P_2/P_2_C_2/P_2_C_2.vue';
import P_2_C_3 from '../U2_components/P_2/P_2_C_3/P_2_C_3.vue';

const { pageStyle } = useViewportScaler(394, 854); 
const s3Store = useS3_1Store();

// [FID_P2_003] UI 静态资源配置 (Local Config)
const chapterData = reactive({
  backgroundImageUrl: '/static/images/P_2/P_2_E_1.png', 
});
const backgroundImageUrl = computed(() => chapterData.backgroundImageUrl);

// --- 状态映射 (Mapping Store State to FIDs) ---

// [FID_P2_004] 加载进度
const loadingProgress = computed(() => s3Store.loadingState.progress);

// [FID_P2_006] 错误状态
const hasLoadError = computed(() => s3Store.loadingState.hasError);

// [FID_P2_005] 当前展示的副标题
const currentDisplayTitle = computed(() => s3Store.loadingState.currentDisplayTitle);

// [FID_P2_007] 组合显示的 Loading 文本
const displayLoadingText = computed(() => {
  const title = s3Store.targetLoadChapterTitle;
  const pack = s3Store.targetLoadPackId;
  
  if (title && title !== 'Loading...') {
    return `Loading: ${title}`;
  }
  return `Loading Pack: ${pack}...`;
});

// --- 生命周期 ---

onMounted(() => {
  // [Logic Moved] 页面只负责触发 Store 中的业务流程 (Saga)
  console.log(`[P_2] View mounted, requesting loading sequence.`);
  s3Store.executeLoadingSequence();
  const ctx = getDefaultContext();
  dispatch('routeEnter', ctx, { pageCode: 'P_2' });
});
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
.content-wrapper {
  position: relative;
  width: 394px;
  height: 854px;
  overflow: hidden;
  background-color: #000; 
}
.loading-text {
  position: absolute;
  top: 515px;
  left: 0; right: 0;
  text-align: center;
  color: rgba(210, 185, 150, 1);
  font-family: 'PingFangSC-regular', sans-serif;
  font-size: 14px;
  text-shadow: 1px 1px 3px rgba(0, 0, 0, 0.8);
  z-index: 3; 
  letter-spacing: 1px;
  padding: 0 20px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
</style>