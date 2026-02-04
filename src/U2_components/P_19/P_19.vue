<template>
  <div v-if="store.shareOpen" class="page-container" :style="pageStyle">
    <div class="content-wrapper">
      <P_19_C_1 :shareData="store.shareData" />
      <P_19_C_4 :text="store.shareData.rewardText" />
      <P_19_C_5 :shareUrl="store.shareData.shareUrl">
        <P_19_C_7 
          :shareUrl="store.shareData.shareUrl"
          @copy="handleCopyLink" 
        />
        <P_19_C_9 
          :shareUrl="store.shareData.shareUrl" 
          @share="handleShareFacebook"
        />
        <P_19_C_10 
          :shareUrl="store.shareData.shareUrl"
          @share="handleShareTwitter"
        />
        <P_19_C_11 
          :shareUrl="store.shareData.shareUrl"
          @share="handleShareWhatsApp"
        />
      </P_19_C_5>
      <P_19_C_6 @close="handleClose" />
      <div v-if="store.copyState" class="copy-confirmation">
        Copied!
      </div>
    </div>
  </div>
</template>
<script lang="ts" setup>
import { onMounted } from 'vue';
import { useViewportScaler } from '@/U7_utils/Z_1';
import { useS19_1Store } from '@/U4_stores/S_101/S_19_1'; // Import Store
// --- Component Imports ---
import P_19_C_1 from '@/U2_components/P_19/P_19_C_1/P_19_C_1.vue';
import P_19_C_4 from '@/U2_components/P_19/P_19_C_4/P_19_C_4.vue';
import P_19_C_5 from '@/U2_components/P_19/P_19_C_5/P_19_C_5.vue';
import P_19_C_6 from '@/U2_components/P_19/P_19_C_6/P_19_C_6.vue';
import P_19_C_7 from '@/U2_components/P_19/P_19_C_7/P_19_C_7.vue';
import P_19_C_9 from '@/U2_components/P_19/P_19_C_9/P_19_C_9.vue';
import P_19_C_10 from '@/U2_components/P_19/P_19_C_10/P_19_C_10.vue';
import P_19_C_11 from '@/U2_components/P_19/P_19_C_11/P_19_C_11.vue';
// --- Props & Emits ---
const props = defineProps<{
  initialShareData?: {
    imageUrl: string;
    qrCodeUrl: string;
    shareUrl: string;
    rewardText: string;
  };
}>();
const emit = defineEmits(['close']);
// --- Layout ---
const { pageStyle } = useViewportScaler(440, 956);
// --- Store Initialization ---
const store = useS19_1Store();
// --- Lifecycle Hook ---
onMounted(() => {
  if (props.initialShareData) {
    store.initShareData(props.initialShareData);
  }
});
// --- Event Handlers (Delegate to Store) ---
const handleClose = () => {
  store.closeShare();
  emit('close'); // Also notify parent if needed
};
const handleCopyLink = () => {
  store.copyLink();
};
const handleShareFacebook = () => {
  store.shareFacebook();
};
const handleShareTwitter = () => {
  store.shareTwitter();
};
const handleShareWhatsApp = () => {
  store.shareWhatsApp();
};
</script>
<style scoped>
.page-container {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: 100;
  display: flex;
  justify-content: center;
  align-items: center;
  background: linear-gradient(180deg, rgba(118,112,143,1) 0%,rgba(18,18,18,1) 100%);
}
.copy-confirmation {
  position: fixed;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  color: white;
  padding: 10px 20px;
  border-radius: 8px;
  z-index: 1;
  background-color: rgba(0,0,0,0.8); /* Add background for visibility */
}
</style>
