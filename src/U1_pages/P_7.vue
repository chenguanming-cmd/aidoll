<template>
  <div class="page-container">
    <div class="content-wrapper" :style="pageStyle">
      <div class="sidebar-deco"></div>

      <div class="scroll-host">
        <P_7_C_6
          :topItems="stories.top"
          :gridItems="stories.grid"
          :loading="isLoading"
          :shakeTargetId="shakeTargetId"
          :showEmptyState="p7UiVisible.showEmptyState"
          emptyStateMessage="No stories found"
          @card-click="onCardClick"
        />
      </div>

      <P_7_C_3 :active="activeFilter === 'all'" @click="applyFilter('all')" />

      <P_7_C_4 :active="activeFilter === 'latest'" @click="applyFilter('latest')" />

      <P_7_C_5 :active="activeFilter === 'recent'" @click="applyFilter('recent')" />

      <P_99_C_30 />
      <P_99_C_27 />

      <P_7_C_2
        class="category-menu"
        :items="categories"
        :activeId="activeCategory"
        @select="onCategorySelect"
      />

      <P_99_C_1 :visible="true" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted, onBeforeUnmount, computed, ref } from 'vue';
import { useViewportScaler } from '../U7_utils/Z_1';
import { dispatch } from '@/U9_domain/DC/core/EventDispatcher';
import { getDefaultContext } from '@/U9_domain/DC/core/ContextProvider';
// [Strict] Import Store
import { useS7_1Store, FilterKey } from '@/U4_stores/S_104/S_7_1';
import { StoryInputDC } from '@/U9_domain/DC/StoryInputDC';
import { useVoucherStore } from '@/U4_stores/S_Voucher/VoucherStore';

// Import Components
import P_7_C_2 from '../U2_components/P_7/P_7_C_2/P_7_C_2.vue';
import P_7_C_3 from '../U2_components/P_7/P_7_C_3/P_7_C_3.vue';
import P_7_C_4 from '../U2_components/P_7/P_7_C_4/P_7_C_4.vue';
import P_7_C_5 from '../U2_components/P_7/P_7_C_5/P_7_C_5.vue';
import P_7_C_6 from '../U2_components/P_7/P_7_C_6/P_7_C_6.vue';
import P_99_C_1 from '../U2_components/P_99/P_99_C_1/P_99_C_1.vue';
import P_99_C_30 from '../U2_components/P_99/P_99_C_30/P_99_C_30.vue';
import P_99_C_27 from '../U2_components/P_99/P_99_C_27/P_99_C_27.vue';

const { pageStyle } = useViewportScaler(440, 956);
const store = useS7_1Store();
const shakeTargetId = ref<string | null>(null);
let unSubVoucher: null | (() => void) = null;

const P7ExcelState = {
  P_7_S_1: 'P_7_S_1',
  P_7_S_2: 'P_7_S_2',
  P_7_S_3: 'P_7_S_3',
} as const;
type P7ExcelState = (typeof P7ExcelState)[keyof typeof P7ExcelState];

// --- Map State to FIDs ---

// [FID_P7_001]
const activeFilter = computed(() => store.activeFilter);

// [FID_P7_002]
const activeCategory = computed(() => store.activeCategory);

// [FID_P7_003]
const categories = computed(() => store.categories);

// [FID_P7_004]
const stories = computed(() => store.stories);

// [FID_P7_005]
const isLoading = computed(() => store.isLoading);

const p7ExcelState = computed<P7ExcelState>(() => {
  if (isLoading.value) return P7ExcelState.P_7_S_1;
  const isEmpty = stories.value.top.length === 0 && stories.value.grid.length === 0;
  return isEmpty ? P7ExcelState.P_7_S_3 : P7ExcelState.P_7_S_2;
});

const p7UiVisible = computed(() => {
  const isEmpty = p7ExcelState.value === P7ExcelState.P_7_S_3;
  return {
    showEmptyState: isEmpty,
  };
});

// --- Event Handlers (Delegate to Store) ---

onMounted(() => {
  store.initCatalog();
  const ctx = getDefaultContext();
  dispatch('routeEnter', ctx, { pageCode: 'P_7' });

  const voucherStore = useVoucherStore();
  unSubVoucher = voucherStore.$subscribe((_mutation, state) => {
    const last = state.vouchers[state.vouchers.length - 1];
    const target = last?.payload?.target;
    if (last?.payload?.event === 'VCH_LOCK_HINT' && typeof target === 'string') {
      shakeTargetId.value = target;
      window.setTimeout(() => {
        if (shakeTargetId.value === target) shakeTargetId.value = null;
      }, 420);
    }
  });
});

onBeforeUnmount(() => {
  try { unSubVoucher?.(); } catch { }
  unSubVoucher = null;
});

const applyFilter = (filter: FilterKey) => {
  store.setFilter(filter);
};

const onCategorySelect = (payload: { id: string }) => {
  store.setCategory(payload.id);
};

// [FID_P7_C6_001/002] Card Click Handling
const onCardClick = (payload: { cardType: string; data: any }) => {
  const chapterId = payload.data.id;
  StoryInputDC.dc_chapter_select(chapterId).then((ok) => {
    if (ok) store.enterScenario(chapterId);
  });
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
.content-wrapper {
  position: relative;
  width: 440px;
  height: 956px;
  overflow: hidden;
  background: linear-gradient(180deg, rgba(0,0,0,1) 0%, rgba(104,41,88,1) 100%);
}
.sidebar-deco {
  position: absolute;
  left: 12px;
  top: 173px;
  width: 90px;
  height: 683px;
  z-index: 1;
  border-radius: 15px;
  background: linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(0,0,0,0.5) 100%);
}
.scroll-host {
  position: absolute;
  left: 0;
  width: 440px;
  z-index: 2;
  overflow-y: auto;
  box-sizing: border-box;
  top: 173px;
  height: calc(956px - 173px);
  padding: 0 0 0 105px; /* Leave space for sidebar */
  scrollbar-width: none;
  -ms-overflow-style: none;
}
.scroll-host::-webkit-scrollbar {
  display: none;
}
.category-menu {
  position: absolute;
  left: 28px;
  top: 180px;
  z-index: 10;
}
</style>
