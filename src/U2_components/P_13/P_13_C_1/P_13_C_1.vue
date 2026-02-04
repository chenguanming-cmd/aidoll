<template>
  <div :style="componentStyle">
    <div v-if="props.isLoading" class="loading-container">
      <div v-for="i in 3" :key="i" class="skeleton-card"></div>
    </div>
    <div v-else-if="props.messages && props.messages.length > 0">
      <P_13_C_2
        v-for="message in props.messages"
        :key="message.id"
        :message-data="message"
        @select="handleMessageSelect"
      />
    </div>
    <div v-else class="no-messages-container">
      <p>No messages</p>
    </div>
  </div>
</template>
<script lang="ts" setup>
import P_13_C_2 from '../P_13_C_2/P_13_C_2.vue';
import { IProps, IEmits } from './P_13_C_1_inside_Obj';
import { useControl } from './P_13_C_1_control';
import { useComponentStyles } from './P_13_C_1_inside_UI';
const props = defineProps<IProps>();
const emit = defineEmits<IEmits>();
const { handleMessageSelect } = useControl(props, emit);
// FID_P13_C1_003: componentStyle
const { componentStyle } = useComponentStyles(props);
</script>
<style scoped>
.loading-container,
.no-messages-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 100%;
}
.skeleton-card {
  width: 90%;
  height: 80px;
  margin: 10px;
  background-color: #f0f0f0;
  border-radius: 8px;
}
.no-messages-container p {
  color: #888;
  font-size: 16px;
}
</style>