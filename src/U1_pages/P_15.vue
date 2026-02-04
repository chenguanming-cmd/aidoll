<template>
  <div :style="pageStyle">
    <div :style="backgroundStyle"></div>

    <div class="main-content">
      <img src="/static/images/P_15/P_15_E_1.png" :style="headerImageStyle" alt="Table Header" />

      <div v-if="error" class="error-overlay">
        <p>{{ error }}</p>
      </div>

      <P_99_C_30 />
      <P_99_C_2 :visible="true" />
      
      <P_15_C_1
        v-if="!error"
        :records="records"
        :is-loading="isLoading"
        @request-help="handleRequestHelp"
        class="records-list-container"
      />
    </div>

    <P_18
      :visible="isOrderIssuesPopupVisible"
      :initial-order-id="currentHelpOrderId"
      @close="isOrderIssuesPopupVisible = false"
    />
  </div>
</template>

<script lang="ts" setup>
import { ref, onMounted, CSSProperties, computed } from 'vue';
import { useViewportScaler } from '../U7_utils/Z_1';
import { useS15_1Store } from "../U4_stores/S_101/S_15_1"; // Import Store

// Component Imports
import P_15_C_1 from '../U2_components/P_15/P_15_C_1/P_15_C_1.vue';
import P_99_C_30 from '../U2_components/P_99/P_99_C_30/P_99_C_30.vue';
import P_99_C_2 from '../U2_components/P_99/P_99_C_2/P_99_C_2.vue';
import P_18 from '../U2_components/P_18/P_18.vue'; 

// [FID_P15_006] Page Layout & Style
const { pageStyle } = useViewportScaler(440, 956);

// Store Initialization
const store = useS15_1Store();

// [FID_P15_001] Map Store State to Local Computed (Reactivity)
const records = computed(() => store.records);
// [FID_P15_002] Map Store State
const isLoading = computed(() => store.isLoading);
// [FID_P15_003] Map Store State
const error = computed(() => store.error);

// [FID_P15_004] Local UI State: Current Order ID for Help
const currentHelpOrderId = ref<string | null>(null);

// [FID_P15_005] Local UI State: Popup Visibility
const isOrderIssuesPopupVisible = ref(false);

const backgroundStyle: CSSProperties = {
  position: 'absolute',
  top: 0,
  left: 0,
  width: '100%',
  height: '100%',
  background: 'linear-gradient(180deg, rgba(0,0,0,1) 0%, rgba(104,41,88,1) 100%)',
  zIndex: 0,
};

const headerImageStyle: CSSProperties = {
  position: 'absolute',
  left: '21px',
  top: '134px',
  width: '399px',
  height: '30px',
  zIndex: 1,
};

// Lifecycle Hook
onMounted(() => {
  // Trigger Data Fetch via Store Action
  store.loadRecords();
});

// Event Handlers
const handleRequestHelp = (payload: { orderId: string }) => {
  console.log('[P_15] User requested help for order:', payload.orderId);
  currentHelpOrderId.value = payload.orderId;
  isOrderIssuesPopupVisible.value = true;
};
</script>

<style scoped>
.main-content {
  position: relative;
  z-index: 1;
  height: 100%;
  width: 100%;
}
.records-list-container {
  position: absolute;
  top: 174px;
  left: 21px;
  width: 399px;
  height: calc(100% - 200px);
}
.error-overlay {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  background-color: rgba(255, 0, 0, 0.7);
  color: white;
  padding: 15px 25px;
  border-radius: 8px;
  z-index: 10;
  text-align: center;
}
</style>
