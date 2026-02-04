<template>
  <div :style="pageStyle">
    <div :style="backgroundStyle"></div>
    <div class="main-content">
      <P_99_C_30 />
      <P_99_C_2 :visible="true" />

      <div v-if="isLoading" class="loading-overlay">
        <p>Loading...</p>
      </div>

      <div v-if="!isLoading && error" class="error-display">
        <p>erro: {{ error }}</p>
        <button @click="retryLoad">try again</button>
      </div>

      <P_13_C_1
        v-if="!isLoading && !error"
        :messages="messages"
        :isLoading="isLoading"
        @selectMessage="handleSelectMessage"
        class="message-list-container"
      />
    </div>
  </div>
</template>

<script lang="ts" setup>
import { onMounted, CSSProperties } from 'vue';
import { useViewportScaler } from '../U7_utils/Z_1';
import P_13_C_1 from '../U2_components/P_13/P_13_C_1/P_13_C_1.vue';
import P_99_C_30 from '../U2_components/P_99/P_99_C_30/P_99_C_30.vue';
import P_99_C_2 from '../U2_components/P_99/P_99_C_2/P_99_C_2.vue';
// 引用路径确认：../U4_stores/S_105/S_13_1
import { useMessageStore } from '../U4_stores/S_105/S_13_1';

const { messages, isLoading, error, loadMessages } = useMessageStore();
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

const retryLoad = () => {
  loadMessages();
};

onMounted(() => {
  loadMessages();
});

const handleSelectMessage = (payload: { messageId: string }) => {
  console.log(`Navigating to message with ID: ${payload.messageId}`);
};
</script>

<style scoped>
.main-content {
  position: relative;
  z-index: 1;
  height: 100%;
  width: 100%;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.message-list-container {
  flex-grow: 1;
  overflow-y: auto;
  padding: 20px 10px;
  box-sizing: border-box;
  scrollbar-width: none;
  -ms-overflow-style: none;
}

.message-list-container::-webkit-scrollbar {
  display: none;
}

.loading-overlay, .error-display {
  flex-grow: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  color: white;
  padding: 20px 20px 420px;
  text-align: center;
}

.error-display button {
  margin-top: 15px;
  padding: 3px 16px;
  border: 1px solid white;
  background-color: transparent;
  color: white;
  border-radius: 4px;
  cursor: pointer;
}
</style>
