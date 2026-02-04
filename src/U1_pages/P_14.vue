<template>
  <div :style="pageStyle">
    <div :style="backgroundStyle"></div>
    <div class="main-content">
      <div v-if="error" class="error-overlay">
        <p>{{ error }}</p>
      </div>

      <P_14_C_1
        v-if="!error"
        :is-loading="isLoading"
        :message-details="messageDetails"
      />
      
      <P_99_C_30 />
      <P_99_C_2 :visible="true" />
    </div>
  </div>
</template>

<script lang="ts" setup>
import { onMounted, CSSProperties } from 'vue';
import { useRoute } from 'vue-router';
import { useViewportScaler } from '../U7_utils/Z_1';
import P_14_C_1 from '../U2_components/P_14/P_14_C_1/P_14_C_1.vue';
import P_99_C_30 from '../U2_components/P_99/P_99_C_30/P_99_C_30.vue';
import P_99_C_2 from '../U2_components/P_99/P_99_C_2/P_99_C_2.vue';
// 引用路径确认
import { useMessageDetailsStore } from '../U4_stores/S_105/S_14_1';

const route = useRoute();
const { messageDetails, isLoading, error, loadMessageDetails } = useMessageDetailsStore();
const { pageStyle } = useViewportScaler(440, 956);

const backgroundStyle: CSSProperties = {
  position: 'absolute',
  top: 0,
  left: 0,
  width: '100%',
  height: '100%',
  background: 'linear-gradient(180deg, rgba(0,0,0,1) 0%, rgba(104,41,88,1) 100%)',
  zIndex: 0,
};

onMounted(() => {
  const messageId = (route.params.id as string) || 'msg_activity_123';
  loadMessageDetails(messageId);
});
</script>

<style scoped>
.main-content {
  position: relative;
  z-index: 1;
  height: 100%;
  width: 100%;
}
.error-overlay {
  position: absolute;
  top: 40%;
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
