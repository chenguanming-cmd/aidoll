<template>
  <div class="page-container">
    <div class="page-p10" :style="pageStyle">
      <div :style="sidebarStyle"></div>

      <component
        :is="titleComponent"
        v-if="p10UiVisible.showTitle"
        :character-name="characterName"
      />

      <P_10_C_4 :active="activeRarityFilter === 'All'" @click="handleRarity('All')" />
      <P_10_C_5 :active="activeRarityFilter === 'Normal'" @click="handleRarity('Normal')" />
      <P_10_C_6 :active="activeRarityFilter === 'Rare'" @click="handleRarity('Rare')" />
      <P_10_C_7 :active="activeRarityFilter === 'S_Rare'" @click="handleRarity('S_Rare')" />
      <P_10_C_8 :active="activeRarityFilter === 'SS_Rare'" @click="handleRarity('SS_Rare')" />

      <P_99_C_30 :count="0" />
      <P_99_C_1 :visible="true" />

      <P_10_C_9
        :style="contentContainerStyle"
        :items="collectionItems"
        :loading="isLoading"
        :context-type="pageContext.collectionType"
        @item-click="handleItemClick"
      />

      <div v-if="p10UiVisible.showUpgradePanel" class="upgrade-panel">
        <div class="upgrade-row">
          <div class="upgrade-title">升级预览</div>
          <button class="upgrade-btn" type="button" @click="store.clearMats()">清空材料</button>
          <button class="upgrade-btn primary" type="button" @click="store.commitLevelUp()">确认升级</button>
        </div>

        <div class="upgrade-stats">
          <div class="stat-line">
            <span class="k">当前：</span>
            <span class="v">Lv {{ cur.lv }} · 战力 {{ cur.pow }} · EXP {{ cur.exp }}/100</span>
          </div>
          <div class="stat-line" v-if="prev">
            <span class="k">预览：</span>
            <span class="v green">Lv {{ prev.lv }} · 战力 {{ prev.pow }} · EXP {{ prev.exp }}/100</span>
          </div>
          <div class="stat-line" v-if="prev">
            <span class="k">变化：</span>
            <span class="v green">Lv +{{ Math.max(0, prev.lv - cur.lv) }} · 战力 +{{ Math.max(0, prev.pow - cur.pow) }}</span>
          </div>
        </div>

        <div class="upgrade-bar">
          <div class="bar-track">
            <div class="bar-current" :style="{ width: `${Math.min(100, Math.max(0, curProgress))}%` }"></div>
            <div v-if="prev" class="bar-preview" :style="{ width: `${Math.min(100, Math.max(0, prevProgress))}%` }"></div>
          </div>
        </div>

        <div class="upgrade-mats">
          <div class="mats-title">材料（点击列表项选择/取消）</div>
          <div class="mats-list">
            <span v-if="matIdsText" class="mats-text">{{ matIdsText }}</span>
            <span v-else class="mats-text dim">未选择</span>
          </div>
        </div>

        <div v-if="store.fxActive" class="upgrade-fx"></div>
      </div>

      <div v-if="p10UiVisible.showError" class="error-message">{{ error }}</div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { onMounted, computed, CSSProperties } from 'vue';
import { useRoute } from 'vue-router';
import { useViewportScaler } from '../U7_utils/Z_1';
// [Strict] Import Stores
import { useS10_1Store } from '@/U4_stores/S_102/S_10_1';
import { useS10_2Store } from '@/U4_stores/S_102/S_10_2';
import { LevelUpInputDC } from '@/U9_domain/DC/LevelUpInputDC';

// Components
import P_10_C_1 from '../U2_components/P_10/P_10_C_1/P_10_C_1.vue';
import P_10_C_2 from '../U2_components/P_10/P_10_C_2/P_10_C_2.vue';
import P_10_C_3 from '../U2_components/P_10/P_10_C_3/P_10_C_3.vue';
import P_10_C_4 from '../U2_components/P_10/P_10_C_4/P_10_C_4.vue';
import P_10_C_5 from '../U2_components/P_10/P_10_C_5/P_10_C_5.vue';
import P_10_C_6 from '../U2_components/P_10/P_10_C_6/P_10_C_6.vue';
import P_10_C_7 from '../U2_components/P_10/P_10_C_7/P_10_C_7.vue';
import P_10_C_8 from '../U2_components/P_10/P_10_C_8/P_10_C_8.vue';
import P_10_C_9 from '../U2_components/P_10/P_10_C_9/P_10_C_9.vue';
// Fix: Import Types explicitly
import type { ItemClickPayload } from '../U2_components/P_10/P_10_C_9/P_10_C_9_inside_Obj';
import P_99_C_30 from '../U2_components/P_99/P_99_C_30/P_99_C_30.vue';
import P_99_C_1 from '../U2_components/P_99/P_99_C_1/P_99_C_1.vue';

// Utils
const { pageStyle } = useViewportScaler(440, 956);
const route = useRoute();
const store = useS10_1Store();
const actionStore = useS10_2Store();

const P10ExcelState = {
  P_10_S_1: 'P_10_S_1',
  P_10_S_2: 'P_10_S_2',
  P_10_S_3: 'P_10_S_3',
  P_10_S_4: 'P_10_S_4',
} as const;
type P10ExcelState = (typeof P10ExcelState)[keyof typeof P10ExcelState];

// --- Map State to FIDs ---

// [FID_P10_001]
const pageContext = computed(() => store.pageContext);

// [FID_P10_002]
const characterName = computed(() => store.characterName);

// [FID_P10_003]
const activeRarityFilter = computed(() => store.activeRarityFilter);

// [FID_P10_004]
const collectionItems = computed(() => store.collectionItems);

// [FID_P10_005]
const isLoading = computed(() => store.isLoading);
const error = computed(() => store.error);

const isUpgradeMode = computed(() => {
  const v = (route.query.upgrade as string) || (route.query.mode as string) || '';
  return v === '1' || v === 'upgrade';
});

const p10ExcelState = computed<P10ExcelState>(() => {
  if (isLoading.value) return P10ExcelState.P_10_S_1;
  if (error.value) return P10ExcelState.P_10_S_4;
  if (isUpgradeMode.value) return P10ExcelState.P_10_S_3;
  return P10ExcelState.P_10_S_2;
});

const p10UiVisible = computed(() => {
  const showTitle = p10ExcelState.value === P10ExcelState.P_10_S_2 || p10ExcelState.value === P10ExcelState.P_10_S_3;
  const showUpgradePanel = p10ExcelState.value === P10ExcelState.P_10_S_3;
  const showError = p10ExcelState.value === P10ExcelState.P_10_S_4;
  return { showTitle, showUpgradePanel, showError };
});

// [FID_P10_006] Dynamic Title Component
const titleComponent = computed(() => {
  const map: Record<string, any> = {
    Card: P_10_C_1,
    Script: P_10_C_2,
    Video: P_10_C_3,
  };
  return pageContext.value.collectionType ? map[pageContext.value.collectionType] : null;
});

// --- Event Handlers (Delegate to Store) ---

onMounted(() => {
  const id = (route.params.characterId as string) || (route.query.characterId as string);
  const type = (route.params.type as any) || (route.query.type as any) || 'Card';
  void store.initPage(id, type);
  void (async () => {
    await store.initLevelUp(id);
    store.preview = LevelUpInputDC.dc_levelup_sim(store.upgradeKey || 'default_char', { ids: store.selectedMatIds });
  })();
});

const handleRarity = (rarity: string) => {
  store.setRarity(rarity);
};

const handleItemClick = (payload: ItemClickPayload) => {
  if (isUpgradeMode.value) {
    void store.toggleMatByItemId(payload.itemId);
    return;
  }
  actionStore.openShowcase({ itemId: payload.itemId, fromType: pageContext.value.collectionType });
};

const cur = computed(() => LevelUpInputDC.getCharState(store.upgradeKey || 'default_char'));
const prev = computed(() => store.preview);
const curProgress = computed(() => {
  const exp = Number(cur.value.exp ?? 0);
  return (Math.max(0, Math.min(100, exp)) / 100) * 100;
});
const prevProgress = computed(() => {
  const exp = Number(prev.value?.exp ?? 0);
  return (Math.max(0, Math.min(100, exp)) / 100) * 100;
});
const matIdsText = computed(() => store.selectedMatIds.slice(0, 64).join(', '));

// --- Styles ---
const sidebarStyle: CSSProperties = {
  position: 'absolute',
  left: '12px',
  top: '173px',
  width: '90px',
  height: '683px',
  borderRadius: '15px',
  background: 'linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(0,0,0,0.5) 100%)',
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
.page-p10 {
  position: relative;
  overflow: hidden;
  background: linear-gradient(180deg, rgba(0,0,0,1) 0%, rgba(104,41,88,1) 100%);
}
.error-message {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  color: #D32F2F;
  background-color: rgba(255, 255, 255, 0.9);
  padding: 12px 24px;
  border-radius: 8px;
  font-weight: 500;
  z-index: 100;
}

.upgrade-panel {
  position: absolute;
  left: 105px;
  right: 15px;
  top: 110px;
  z-index: 20;
  padding: 10px 12px;
  border-radius: 12px;
  background: rgba(0, 0, 0, 0.45);
  backdrop-filter: blur(6px);
  color: rgba(255, 255, 255, 0.9);
}
.upgrade-row {
  display: flex;
  align-items: center;
  gap: 10px;
}
.upgrade-title {
  font-size: 14px;
  font-weight: 600;
  flex: 1;
}
.upgrade-btn {
  padding: 6px 10px;
  border-radius: 10px;
  border: 1px solid rgba(255, 255, 255, 0.18);
  background: rgba(255, 255, 255, 0.06);
  color: rgba(255, 255, 255, 0.9);
  cursor: pointer;
}
.upgrade-btn.primary {
  border-color: rgba(251, 95, 202, 0.55);
  background: rgba(251, 95, 202, 0.18);
}
.upgrade-stats {
  margin-top: 10px;
  display: grid;
  gap: 6px;
  font-size: 12px;
}
.stat-line .k {
  color: rgba(255, 255, 255, 0.65);
}
.stat-line .v {
  color: rgba(255, 255, 255, 0.9);
}
.green {
  color: rgba(95, 251, 204, 1);
}
.upgrade-bar {
  margin-top: 10px;
}
.bar-track {
  position: relative;
  width: 100%;
  height: 6px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.12);
  overflow: hidden;
}
.bar-current {
  position: absolute;
  left: 0;
  top: 0;
  height: 100%;
  background: rgba(255, 255, 255, 0.35);
  transition: width 140ms linear;
}
.bar-preview {
  position: absolute;
  left: 0;
  top: 0;
  height: 100%;
  background: linear-gradient(69.65deg, rgba(110,0,74,1) 17.22%,rgba(251,95,202,1) 99.54%);
  transition: width 140ms linear;
  opacity: 0.9;
}
.upgrade-mats {
  margin-top: 10px;
  font-size: 12px;
}
.mats-title {
  color: rgba(255, 255, 255, 0.65);
}
.mats-list {
  margin-top: 6px;
}
.mats-text {
  word-break: break-all;
}
.dim {
  color: rgba(255, 255, 255, 0.45);
}
.upgrade-fx {
  position: absolute;
  inset: 0;
  border-radius: 12px;
  pointer-events: none;
  animation: p10-upgrade-fx 650ms ease-out both;
}
@keyframes p10-upgrade-fx {
  0% { box-shadow: 0 0 0 rgba(251,95,202,0); background: rgba(251,95,202,0.0); }
  35% { box-shadow: 0 0 42px rgba(251,95,202,0.55); background: rgba(251,95,202,0.10); }
  100% { box-shadow: 0 0 0 rgba(251,95,202,0); background: rgba(251,95,202,0.0); }
}
</style>
