<template>
  <div :style="pageStyle">
    <div :style="backgroundStyle"></div>

    <div v-if="isLoading" class="loading-overlay">Loading...</div>

    <div v-else class="main-content">
		
		<P_99_C_30 />
		
      <P_12_C_1
        :src="avatarUrl"
        @click="handleAvatarClick"
      />

      <P_12_C_2
        :value="isEditingUsername ? editableUsername : username"
        :is-editing="isEditingUsername"
        :has-error="s12_1.usernameEditHasError"
        @update:value="handleUsernameInput"
        @blur="handleUsernameBlur"
      />
      
      <P_99_C_30 />

      <P_12_C_3
        v-if="!isEditingUsername"
        @click="enterEditMode"
      />
      <P_12_C_4
        v-else
        @click="saveUsername"
      />

      <P_12_C_5
        v-if="isAvatarGridVisible"
        :avatar-data="allAvatars"
        @select-avatar="handleSelectAvatar"
        @purchase-avatar="handlePurchaseAvatar"
        @show-info="handleShowInfo"
      />
      
      <P_99_C_2 :visible="true" />
	  
	  
    </div>
  </div>
</template>

<script lang="ts" setup>
import { onBeforeUnmount, onMounted, computed, CSSProperties } from 'vue';
import { useViewportScaler } from '../U7_utils/Z_1';
// Import Stores
import { useS12_1Store } from '@/U4_stores/S_101/S_12_1';
import { useS12_2Store } from '@/U4_stores/S_101/S_12_2';
import { useS12_3Store } from '@/U4_stores/S_101/S_12_3';

// Components
import P_12_C_1 from '../U2_components/P_12/P_12_C_1/P_12_C_1.vue';
import P_12_C_2 from '../U2_components/P_12/P_12_C_2/P_12_C_2.vue';
import P_12_C_3 from '../U2_components/P_12/P_12_C_3/P_12_C_3.vue';
import P_12_C_4 from '../U2_components/P_12/P_12_C_4/P_12_C_4.vue';
import P_12_C_5 from '../U2_components/P_12/P_12_C_5/P_12_C_5.vue';
import P_99_C_30 from '../U2_components/P_99/P_99_C_30/P_99_C_30.vue';
import P_99_C_2 from '../U2_components/P_99/P_99_C_2/P_99_C_2.vue';

import type { AvatarItemDTO } from '@/U3_api/P_12/A_UserProfile';

const { pageStyle } = useViewportScaler(440, 956);

const s12_1 = useS12_1Store(); // Basic Info
const s12_2 = useS12_2Store(); // Privacy/Avatar
const s12_3 = useS12_3Store(); // Purchase

// --- Map State ---
const username = computed(() => s12_1.username);
const isEditingUsername = computed(() => s12_1.isEditingUsername);
const editableUsername = computed({
  get: () => s12_1.editableUsername,
  set: (val) => s12_1.editableUsername = val
});

const avatarUrl = computed(() => s12_2.avatarUrl);
const allAvatars = computed(() => s12_2.allAvatars);
const isAvatarGridVisible = computed(() => s12_2.isAvatarGridVisible); // Defaults to true now

const isLoading = computed(() => s12_1.isLoading || s12_2.isLoading);

function getQueryParam(key: string): string | null {
  if (typeof window === 'undefined') return null;
  try {
    const url = new URL(window.location.href);
    const v = url.searchParams.get(key);
    if (v !== null) return v;
  } catch { }
  const hash = window.location.hash || '';
  const qIndex = hash.indexOf('?');
  if (qIndex < 0) return null;
  const params = new URLSearchParams(hash.slice(qIndex + 1));
  return params.get(key);
}

function isEmbeddedMode(): boolean {
  return getQueryParam('embed') === '1';
}

type ObserverCmdMessage = {
  __aidoll_observer_cmd__?: boolean;
  action?: string;
  payload?: any;
};

async function handleObserverCmd(e: MessageEvent) {
  const data = e.data as ObserverCmdMessage;
  if (!data || data.__aidoll_observer_cmd__ !== true) return;
  if (!data.action) return;

  switch (data.action) {
    case 'testProfileEdit': {
      const name = typeof data.payload?.name === 'string' ? data.payload.name : '小明';
      s12_1.enterEdit();
      s12_1.editableUsername = name;
      await s12_1.saveUsername(name);
      break;
    }
    default:
      break;
  }
}

// --- Handlers ---
onMounted(() => {
  s12_1.initUserData();
  s12_2.initAvatarData();

  if (isEmbeddedMode()) {
    window.addEventListener('message', handleObserverCmd);
  }
});

onBeforeUnmount(() => {
  if (isEmbeddedMode()) {
    window.removeEventListener('message', handleObserverCmd);
  }
});

const enterEditMode = () => s12_1.enterEdit();
const handleUsernameInput = (val: string) => { s12_1.editableUsername = val; };
const saveUsername = () => s12_1.saveUsername(editableUsername.value);
const handleUsernameBlur = () => s12_1.saveUsername(editableUsername.value);

const handleAvatarClick = () => {
    // Optional: could toggle grid visibility if desired, but requirement says "default show"
    // s12_2.openAvatarGrid(); 
};
const handleSelectAvatar = (avatar: AvatarItemDTO) => s12_2.selectAvatar(avatar);
const handlePurchaseAvatar = (avatar: AvatarItemDTO) => s12_3.buyAvatar(avatar);
const handleShowInfo = (info: { unlockCondition: string }) => {
    alert(`Locked: ${info.unlockCondition}`);
};

// --- Styles ---
const backgroundStyle: CSSProperties = {
  position: 'absolute',
  top: 0,
  left: 0,
  width: '100%',
  height: '100%',
  background: 'linear-gradient(180deg, rgba(0,0,0,1) 0%, rgba(104,41,88,1) 100%)',
  zIndex: 0,
};
</script>

<style scoped>
.loading-overlay {
  position: absolute;
  top: 0; left: 0; width: 100%; height: 100%;
  display: flex; justify-content: center; align-items: center;
  color: white; font-size: 20px; background-color: rgba(0, 0, 0, 0.5);
  z-index: 100;
}
.main-content {
  position: relative; width: 100%; height: 100%;
}
</style>
