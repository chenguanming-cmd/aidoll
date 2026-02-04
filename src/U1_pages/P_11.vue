<template>
  <div :style="pageStyle">
    <div :style="backgroundStyle"></div>
    <div :style="sidebarRectangleStyle"></div>

    <div class="main-container">
      <P_11_C_1 :items="interactionItems" :style="sidebarContainerStyle" @select="handleSidebarSelect" />

      <P_11_C_3 v-if="collectible" :collectibleData="collectible" />
      
      <P_99_C_30 />
      
      <P_11_C_12 @click="handleShareClick" />
      
      <P_99_C_1 :visible="true" />
    </div>

    <P_19
      v-if="isSharePopupVisible"
      :initial-share-data="shareData"
      @close="handleClosePopup"
    />
  </div>
</template>

<script lang="ts" setup>
import { onMounted, computed, reactive, CSSProperties } from 'vue';
import { useRoute } from 'vue-router';
import { useViewportScaler } from '../U7_utils/Z_1';
import { dispatch } from '@/U9_domain/DC/core/EventDispatcher';
import { getDefaultContext } from '@/U9_domain/DC/core/ContextProvider';

// [Strict] Import Stores
import { useS11_1Store } from '@/U4_stores/S_102/S_11_1';
import { useS11_2Store } from '@/U4_stores/S_102/S_11_2';

// Components
import P_11_C_1 from '../U2_components/P_11/P_11_C_1/P_11_C_1.vue';
import P_11_C_3 from '../U2_components/P_11/P_11_C_3/P_11_C_3.vue';
import P_11_C_12 from '../U2_components/P_11/P_11_C_12/P_11_C_12.vue';
import P_99_C_30 from '../U2_components/P_99/P_99_C_30/P_99_C_30.vue';
import P_99_C_1 from '../U2_components/P_99/P_99_C_1/P_99_C_1.vue';
import P_19 from '../U2_components/P_19/P_19.vue';

// [FID_P11_004]
const { pageStyle } = useViewportScaler(440, 956);
const route = useRoute();
const dataStore = useS11_1Store();   // S_11_1
const shareStore = useS11_2Store();  // S_11_2

// --- Map State to FIDs ---

// [FID_P11_001]
const collectible = computed(() => dataStore.collectible);

// [FID_P11_002]
const interactionItems = computed(() => dataStore.interactionItems);

// [FID_P11_003]
const isSharePopupVisible = computed(() => shareStore.isSharePopupVisible);
const shareData = computed(() => shareStore.shareData);

// --- Event Handlers ---

onMounted(() => {
  const itemId =
    (route.params.itemId as string) ||
    (route.query.itemId as string) ||
    'default-item';
  dataStore.loadShowcase(itemId); // S_11_1 Action
  const ctx = getDefaultContext();
  dispatch('routeEnter', ctx, { pageCode: 'P_11' });
});

const handleSidebarSelect = (payload: { itemId: string }) => {
  const raw = String(payload?.itemId ?? '');
  const m = raw.match(/\d+/g);
  const skinId = m ? Number(m[m.length - 1]) : 1;
  void dataStore.switchSkin(Number.isFinite(skinId) ? skinId : 1);
};

const handleShareClick = () => {
  shareStore.openSharePopup(); // S_11_2 Action
};

const handleClosePopup = () => {
  shareStore.closeSharePopup(); // S_11_2 Action
};

// --- Styles ---
const backgroundStyle = reactive<CSSProperties>({
  position: 'absolute',
  width: '100%',
  height: '100%',
  background: 'linear-gradient(180deg, rgba(0,0,0,1) 0%, rgba(104,41,88,1) 100%)',
  zIndex: 0,
});

const sidebarRectangleStyle = reactive<CSSProperties>({
  position: 'absolute',
  left: '12px',
  top: '173px',
  width: '90px',
  height: '683px',
  borderRadius: '15px',
  background: 'linear-gradient(180deg, rgba(0,0,0,0) 0%,rgba(0,0,0,0.5) 100%)',
  zIndex: 1,
});

const sidebarContainerStyle = reactive<CSSProperties>({
    position: 'absolute',
    left: '12px',
    top: '173px',
    width: '90px',
    height: '520px', 
    zIndex: 2,
});
</script>

<style>
body, html { margin: 0; padding: 0; font-family: sans-serif; }
.main-container { position: relative; width: 100%; height: 100%; }
</style>
