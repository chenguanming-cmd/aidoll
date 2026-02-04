<template>
  <div class="page-container">
    <div class="page-p9" :style="pageStyle">
      <div :style="sidebarStyle"></div>

      <P_9_C_1
        :active="activeFilter === 'Card'"
        label="Card"
        @click="handleFilterChange('Card')"
      />
      
      <P_9_C_2
        :active="activeFilter === 'Script'"
        @click="handleFilterChange('Script')"
      />
      
      <P_9_C_3
        :active="activeFilter === 'Video'"
        @click="handleFilterChange('Video')"
      />

      <P_99_C_27 v-model="dummyModelValue" />
      
      <P_99_C_30 :count="0" />
      
      <P_99_C_1 :visible="true" />

      <div :style="contentContainerStyle">
        <P_9_C_4
          :items="collectionItems"
          :loading="isLoading"
          :filter-type="activeFilter"
          @itemClick="handleItemClick"
        />
      </div>

      <div v-if="p9UiVisible.showError" class="error-message">{{ error }}</div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { onMounted, computed, CSSProperties, ref } from 'vue';
import { useViewportScaler } from '../U7_utils/Z_1';
// [Strict] Import Stores
import { useS9_1Store, FilterType } from '@/U4_stores/S_102/S_9_1';
import { useS9_2Store } from '@/U4_stores/S_102/S_9_2';

// Components
import P_9_C_1 from '../U2_components/P_9/P_9_C_1/P_9_C_1.vue';
import P_9_C_2 from '../U2_components/P_9/P_9_C_2/P_9_C_2.vue';
import P_9_C_3 from '../U2_components/P_9/P_9_C_3/P_9_C_3.vue';
import P_9_C_4 from '../U2_components/P_9/P_9_C_4/P_9_C_4.vue';
import P_99_C_30 from '../U2_components/P_99/P_99_C_30/P_99_C_30.vue';
import P_99_C_27 from '../U2_components/P_99/P_99_C_27/P_99_C_27.vue';
import P_99_C_1 from '../U2_components/P_99/P_99_C_1/P_99_C_1.vue';

// [FID_P9_004]
const { pageStyle } = useViewportScaler(440, 956);
const dataStore = useS9_1Store();
const actionStore = useS9_2Store();

// [Fix] Dummy ref for P99 components
const dummyModelValue = ref('');

const P9ExcelState = {
  P_9_S_1: 'P_9_S_1',
  P_9_S_2: 'P_9_S_2',
  P_9_S_3: 'P_9_S_3',
  P_9_S_4: 'P_9_S_4',
} as const;
type P9ExcelState = (typeof P9ExcelState)[keyof typeof P9ExcelState];

// --- Map State to FIDs ---

// [FID_P9_001]
const activeFilter = computed(() => dataStore.activeFilter);

// [FID_P9_002]
const collectionItems = computed(() => dataStore.collectionItems);

// [FID_P9_003]
const isLoading = computed(() => dataStore.isLoading);

const error = computed(() => dataStore.error);

const p9ExcelState = computed<P9ExcelState>(() => {
  if (isLoading.value) return P9ExcelState.P_9_S_1;
  if (error.value) return P9ExcelState.P_9_S_4;
  if (collectionItems.value.length === 0) return P9ExcelState.P_9_S_3;
  return P9ExcelState.P_9_S_2;
});

const p9UiVisible = computed(() => {
  return {
    showError: p9ExcelState.value === P9ExcelState.P_9_S_4,
  };
});

// --- Event Handlers (Delegate to Store) ---

onMounted(() => {
  dataStore.initCollection();
});

const handleFilterChange = (filter: FilterType) => {
  dataStore.setFavFilter(filter);
};

const handleItemClick = (payload: { characterId: string; filterType: string }) => {
  actionStore.openFavRole(payload);
};

// --- Styles ---
const sidebarStyle: CSSProperties = {
  position: 'absolute',
  left: '12px',
  top: '173px',
  width: '90px',
  height: '683px',
  borderRadius: '15px',
  background: 'linear-gradient(180deg, rgba(0,0,0,0) 0%,rgba(0,0,0,0.5) 100%)',
  zIndex: 1,
};

const contentContainerStyle: CSSProperties = {
  position: 'absolute',
  left: '105px',
  top: '173px',
  right: '15px',
  bottom: '15px',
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
.page-p9 {
  position: relative;
  overflow: hidden;
  background: linear-gradient(180deg, rgba(0, 0, 0, 1) 0%, rgba(104, 41, 88, 1) 100%);
}
.error-message {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  color: red;
  background-color: rgba(255, 255, 255, 0.8);
  padding: 10px 20px;
  border-radius: 8px;
  z-index: 100;
}
</style>
