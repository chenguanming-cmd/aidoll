<template>
  <div class="page-container">
    <div class="content-wrapper" :style="pageStyle">
      <div v-if="isLoading" class="loading-placeholder">Loading...</div>
      
      <template v-else>
        <P_4_C_1 :title="scriptTitle" />
        
        <P_4_C_2 
            :character-sets="characterSets" 
            :current-index="currentIndex" 
        />

        <div :style="elementStyles.P_4_E_2">选择你想攻略的剧情</div>
        <div :style="elementStyles.P_4_E_3"></div>
        <img src="/static/images/P_4/P_4_E_4.gif" :style="elementStyles.P_4_E_4" alt="火焰动画" />
        <div :style="elementStyles.P_4_E_18"></div>
        
        <P_4_C_11 :title="currentActTitle" />
        
        <div :style="elementStyles.P_4_E_3"></div>
        
        <P_4_C_13 :active="true" />
        
        <P_4_C_12 @click="handleContinue" />
        
        <P_4_C_14 
            @click="handlePrev" 
            :disabled="!canGoPrev" 
        />
        
        <P_4_C_15 
            @click="handleNext" 
            :disabled="!canGoNext" 
        />
      </template>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { onMounted, computed, CSSProperties } from 'vue';
import { useViewportScaler } from '../U7_utils/Z_1';
// [Strict] Import Store (不再直接 Import Config JSON)
import { useS4_1Store } from '@/U4_stores/S_104/S_4_1';

// Import Components
import P_4_C_1 from '../U2_components/P_4/P_4_C_1/P_4_C_1.vue';
import P_4_C_2 from '../U2_components/P_4/P_4_C_2/P_4_C_2.vue';
import P_4_C_11 from '../U2_components/P_4/P_4_C_11/P_4_C_11.vue';
import P_4_C_12 from '../U2_components/P_4/P_4_C_12/P_4_C_12.vue';
import P_4_C_13 from '../U2_components/P_4/P_4_C_13/P_4_C_13.vue';
import P_4_C_14 from '../U2_components/P_4/P_4_C_14/P_4_C_14.vue';
import P_4_C_15 from '../U2_components/P_4/P_4_C_15/P_4_C_15.vue';

const { pageStyle } = useViewportScaler(440, 956);
const store = useS4_1Store();

// --- Map State to FIDs ---

// [FID_P4_005]
const isLoading = computed(() => store.isLoading);

// [FID_P4_001]
const scriptTitle = computed(() => store.scriptTitle);

// [FID_P4_002]
const characterSets = computed(() => store.characterSets);

// [FID_P4_003]
const currentIndex = computed(() => store.currentIndex);

// [FID_P4_004]
const currentActTitle = computed(() => store.currentActTitle);

// Button Logic States
const canGoPrev = computed(() => store.canGoPrev);
const canGoNext = computed(() => store.canGoNext);

// --- Event Handlers (Delegate to Store) ---

onMounted(() => {
    // 页面挂载时通知 Store 去调用 API 初始化数据
    store.initData();
});

const handlePrev = () => {
    store.prevCharacter();
};

const handleNext = () => {
    store.nextCharacter();
};

const handleContinue = () => {
    // 确认选择，执行跳转业务逻辑
    store.confirmSelection();
};

// Static Styles
const elementStyles: { [key: string]: CSSProperties } = {
  P_4_E_2: { position: 'absolute', left: '2px', top: '235px', width: '437px', height: '23px', lineHeight: '23px', color: 'rgba(138,138,138,1)', fontSize: '16px', textAlign: 'center', fontFamily: 'PingFangSC-regular', zIndex: 2 },
  P_4_E_3: { position: 'absolute', left: '0px', top: '250px', width: '100%', height: '456px', background: 'radial-gradient(50% 50% at 50% 50%, rgba(104,41,88,0.3) 0%,rgba(79,79,79,0) 100%)', zIndex: 2 },
  P_4_E_4: { position: 'absolute', left: '68px', top: '330px', width: '336px', height: '296px', backgroundColor: 'transparent', filter: 'brightness(1.2) hue-rotate(-30deg)', zIndex: 3 },
  P_4_E_18: { position: 'absolute', left: '0px', top: '626px', width: '100%', height: '330px', background: 'linear-gradient(180deg, rgba(0,0,0,0) 0%,rgba(0,0,0,1) 100%)', zIndex: 6, pointerEvents: 'none' },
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
  background-color: #000;
}
.loading-placeholder {
    color: white;
    font-size: 20px;
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
}
</style>