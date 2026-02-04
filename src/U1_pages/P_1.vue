<template>
  <div class="page-container">
    <div class="content-wrapper" :style="pageStyle">
      <div class="top-bar-container">
        <P_99_C_30 />
      </div>

      <div class="element-P_1_E_22"></div>
      <div class="element-P_1_E_23"></div>
      
      <P_1_C_1 @onMenuClick="handleMenuClick" />
      
      <P_1_C_4 :show-hint="hasNewMessages" @click="showChatListSidebar" />
      <P_1_C_8 :show-hint="showAvatarHint" />
      <P_1_C_11 v-if="activeCarouselCharacter.name" :name="activeCarouselCharacter.name" />
      
      <P_1_C_16 :visible="p1UiVisible.menuButtons" @click="handleShowSharePopup" />
      
      <P_1_C_12 :visible="p1UiVisible.menuButtons" />
      <P_1_C_13 :visible="p1UiVisible.menuButtons" />
      <P_1_C_17 :visible="p1UiVisible.menuButtons" />
      <P_1_C_18 :visible="p1UiVisible.menuButtons" />
      <P_1_C_21 />
      <P_1_C_23 :unlocked="isCharacterUnlocked" />
      <P_1_C_24 :visible="!isCharacterUnlocked" />
      <P_1_C_25 />
      <P_1_C_26 :visible="p1UiVisible.chatSidebar" @close="handleCloseChatSidebar" />
    </div>

    <P_19 />
    <P_99_C_34 />
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, computed } from 'vue';
import { useViewportScaler } from '../U7_utils/Z_1';
import { dispatch } from '@/U9_domain/DC/core/EventDispatcher';
import { getDefaultContext } from '@/U9_domain/DC/core/ContextProvider';
import { useCharactersStore } from '@/U4_stores/characters';
import { useS19_1Store } from '@/U4_stores/S_101/S_19_1';
import { useS99_7Store } from '@/U4_stores/S_106/S_99_7';
import { useS99_8Store } from '@/U4_stores/S_106/S_99_8';

// Component Imports
import P_99_C_30 from '../U2_components/P_99/P_99_C_30/P_99_C_30.vue';
import P_1_C_1 from '../U2_components/P_1/P_1_C_1/P_1_C_1.vue';
import P_1_C_4 from '../U2_components/P_1/P_1_C_4/P_1_C_4.vue';
import P_1_C_8 from '../U2_components/P_1/P_1_C_8/P_1_C_8.vue';
import P_1_C_11 from '../U2_components/P_1/P_1_C_11/P_1_C_11.vue';
import P_1_C_12 from '../U2_components/P_1/P_1_C_12/P_1_C_12.vue';
import P_1_C_13 from '../U2_components/P_1/P_1_C_13/P_1_C_13.vue';
import P_1_C_16 from '../U2_components/P_1/P_1_C_16/P_1_C_16.vue';
import P_1_C_17 from '../U2_components/P_1/P_1_C_17/P_1_C_17.vue';
import P_1_C_18 from '../U2_components/P_1/P_1_C_18/P_1_C_18.vue';
import P_1_C_21 from '../U2_components/P_1/P_1_C_21/P_1_C_21.vue';
import P_1_C_23 from '../U2_components/P_1/P_1_C_23/P_1_C_23.vue';
import P_1_C_24 from '../U2_components/P_1/P_1_C_24/P_1_C_24.vue';
import P_1_C_25 from '../U2_components/P_1/P_1_C_25/P_1_C_25.vue';
import P_1_C_26 from '../U2_components/P_1/P_1_C_26/P_1_C_26.vue';
import P_99_C_34 from '../U2_components/P_99/P_99_C_34/P_99_C_34.vue';
import P_19 from '../U2_components/P_19/P_19.vue';

const { pageStyle } = useViewportScaler(440, 956);

// --- State managed locally by this page ---
const isMenuOpen = ref(false);
const charactersStore = useCharactersStore();
const activeCarouselCharacter = computed(() => charactersStore.activeCarouselCharacter);
const shareStore = useS19_1Store();
const redDotStore = useS99_7Store();
const rewardStore = useS99_8Store();
const showAvatarHint = ref(true); 
const isCharacterUnlocked = ref(false);
const isChatSidebarVisible = ref(false);
const hasNewMessages = computed(() => redDotStore.redDotRoot);

const P1ExcelState = {
  P_1_S_1: 'P_1_S_1',
  P_1_S_2: 'P_1_S_2',
  P_1_S_3: 'P_1_S_3',
  P_1_S_4: 'P_1_S_4',
  P_1_S_5: 'P_1_S_5',
} as const;
type P1ExcelState = (typeof P1ExcelState)[keyof typeof P1ExcelState];

const p1ExcelState = computed<P1ExcelState>(() => {
  if (rewardStore.visible) return P1ExcelState.P_1_S_5;
  if (shareStore.shareOpen) return P1ExcelState.P_1_S_4;
  if (isChatSidebarVisible.value) return P1ExcelState.P_1_S_3;
  if (isMenuOpen.value) return P1ExcelState.P_1_S_2;
  return P1ExcelState.P_1_S_1;
});

const p1UiVisible = computed(() => {
  const isMenu = p1ExcelState.value === P1ExcelState.P_1_S_2;
  const isChat = p1ExcelState.value === P1ExcelState.P_1_S_3;
  const isBlockingOverlay = p1ExcelState.value === P1ExcelState.P_1_S_4 || p1ExcelState.value === P1ExcelState.P_1_S_5;
  return {
    menuButtons: isMenu && !isBlockingOverlay,
    chatSidebar: isChat && !isBlockingOverlay,
  };
});

const handleMenuClick = () => {
  isMenuOpen.value = !isMenuOpen.value;
};

const handleShowSharePopup = async () => {
  const character = activeCarouselCharacter.value;
  const characterId = String(character?.id ?? '').trim();
  const characterName = String(character?.name ?? '').trim();
  const shareUrl = `https://example.com/share?characterId=${encodeURIComponent(characterId || characterName)}`;
  const payload = {
    imageUrl: character?.imageUrl || 'https://placehold.co/300x450/cccccc/ffffff?text=Image',
    shareUrl,
    qrCodeUrl: `https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${encodeURIComponent(shareUrl)}`,
    rewardText: characterName ? `Share ${characterName} to earn rewards!` : 'Share to earn rewards!',
  };
  await shareStore.initShareData(payload);
};

const showChatListSidebar = () => {
    isChatSidebarVisible.value = true;
    redDotStore.clearMailUnread();
};

const handleCloseChatSidebar = () => {
    isChatSidebarVisible.value = false;
}

onMounted(() => {
  const ctx = getDefaultContext();
  dispatch('routeEnter', ctx, { pageCode: 'P_1' });
  redDotStore.startRedDotTicker();
});
</script>

<style scoped>
.page-container {
  width: 100vw;
  height: 100vh;
  display: flex;
  background-color: black;
  justify-content: center;
  align-items: center;
  background-color: #000;
}
.content-wrapper {
  position: relative;
  width: 440px;
  height: 956px;
  overflow: hidden;
  background-color: #f0f0f0; 
}
.top-bar-container {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 80px; 
  z-index: 10;
  pointer-events: none;
}
.top-bar-container > :deep(*) {
  pointer-events: auto;
}

.element-P_1_E_22 {
  position: absolute;
  left: 0px;
  top: 626px;
  width: 440px;
  height: 330px;
  background: linear-gradient(180deg, rgba(0, 0, 0, 0) 0%, rgba(0, 0, 0, 1) 100%);
  z-index: 3;
}
.element-P_1_E_23 {
  position: absolute;
  left: 0px;
  top: 0px;
  width: 440px;
  height: 330px;
  background: linear-gradient(180deg, rgba(0, 0, 0, 1) 0%, rgba(0, 0, 0, 0) 100%);
  z-index: 3;
}

.top-bar-container :deep(div:has(> img[src="/static/images/P_99/P_99_E_38.png"])) {
  display: none !important;
}
</style>
