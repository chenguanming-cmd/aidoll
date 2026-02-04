<template>
  <div class="page-container">
    <div class="page-p8" :style="pageStyle">
      <img src="/static/images/P_8/P_8_E_1.png" alt="展示区底图" class="bg-image" />

      <P_8_C_1
        :characterData="selectedCharacterData"
        :loading="isLoading"
        class="character-info-container"
      />

      <div class="unlocked-list-container">
        <P_8_C_11
            :characters="unlockedCharacters"
            :selectedCharacterId="selectedCharacterId"
            @selectCharacter="handleCharacterSelect"
        />
      </div>
      
      <P_8_C_14
        :lockedCharacters="lockedCharacters"
        class="locked-list-container"
        @select="handleLockedSelect"
      />

      <P_8_C_10 
        :disabled="p8UiVisible.chatDisabled" 
        @click="handleChatClick"
      />

      <P_99_C_30 />
      <P_99_C_27 />
	  <P_99_C_1 :visible="true" />
    </div>
  </div>
</template>

<script lang="ts" setup>
import { onMounted, computed } from 'vue';
import { useViewportScaler } from '../U7_utils/Z_1';
// [Strict] Import Store
import { useS8_1Store } from '@/U4_stores/S_102/S_8_1';

// Page components
import P_8_C_1 from '../U2_components/P_8/P_8_C_1/P_8_C_1.vue';
import P_8_C_10 from '../U2_components/P_8/P_8_C_10/P_8_C_10.vue';
import P_8_C_11 from '../U2_components/P_8/P_8_C_11/P_8_C_11.vue';
import P_8_C_14 from '../U2_components/P_8/P_8_C_14/P_8_C_14.vue';
import P_99_C_30 from '../U2_components/P_99/P_99_C_30/P_99_C_30.vue';
import P_99_C_27 from '../U2_components/P_99/P_99_C_27/P_99_C_27.vue';
import P_99_C_1 from '../U2_components/P_99/P_99_C_1/P_99_C_1.vue';

// [FID_P8_007]
const { pageStyle } = useViewportScaler(440, 956);
const store = useS8_1Store();

const P8ExcelState = {
  P_8_S_1: 'P_8_S_1',
  P_8_S_2: 'P_8_S_2',
  P_8_S_3: 'P_8_S_3',
  P_8_S_4: 'P_8_S_4',
} as const;
type P8ExcelState = (typeof P8ExcelState)[keyof typeof P8ExcelState];

// --- Map State to FIDs ---

// [FID_P8_004]
const unlockedCharacters = computed(() => store.unlockedCharacters);

// [FID_P8_005]
const lockedCharacters = computed(() => store.lockedCharacters);

// [FID_P8_002]
const selectedCharacterId = computed(() => store.selectedCharacterId);

// [FID_P8_006]
const selectedCharacterData = computed(() => store.selectedCharacterData);

// [FID_P8_003]
const isLoading = computed(() => store.isLoading);
const error = computed(() => store.error);

const p8ExcelState = computed<P8ExcelState>(() => {
  if (isLoading.value) return P8ExcelState.P_8_S_1;
  if (error.value) return P8ExcelState.P_8_S_4;
  if (unlockedCharacters.value.length === 0) return P8ExcelState.P_8_S_3;
  return P8ExcelState.P_8_S_2;
});

const p8UiVisible = computed(() => {
  const chatDisabled = p8ExcelState.value !== P8ExcelState.P_8_S_2 || !selectedCharacterId.value;
  return {
    chatDisabled,
  };
});

// --- Event Handlers (Delegate to Store) ---

onMounted(() => {
  store.initCharacters();
});

const handleCharacterSelect = (payload: { characterId: string }) => {
  store.selectRole(payload.characterId);
};

const handleChatClick = () => {
  store.goChat();
};

const handleLockedSelect = (payload: any) => {
    // 处理未解锁点击，如弹出提示 (Store 暂未实现，可扩展)
    console.log('Locked character selected:', payload);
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

.page-p8 {
  position: relative;
  width: 440px;
  height: 956px;
  overflow: hidden;
  background: linear-gradient(180deg, rgba(0, 0, 0, 1) 0%, rgba(104, 41, 88, 1) 100%);
}

.bg-image, .character-info-container {
  position: absolute;
  left: 12px;
  top: 182px;
  width: 416px;
  height: 388px;
  z-index: 1;
}
.character-info-container { z-index: 2; }

.unlocked-list-container {
  position: absolute;
  top: 590px;
  left: 0;
  width: 100%;
  height: 90px;
  z-index: 3;
}

.locked-list-container {
  position: absolute;
  top: 720px;
  left: 0;
  width: 100%;
  z-index: 3;
}
</style>
