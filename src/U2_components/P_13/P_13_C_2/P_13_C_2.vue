<template>
  <div
    :style="componentStyle"
    class="message-box"
    :class="{ 'is-unread': !props.messageData.isRead }"
    @click="handleClick"
  >
    <div class="message-content">
      <div class="message-icon">
        <P_13_C_5 v-if="props.messageData.type === 'activity'" message-type="activity" />
        <P_13_C_6 v-else-if="props.messageData.type === 'system'" message-type="system" />
      </div>
      <div class="message-details">
        <P_13_C_3 :title="props.messageData.title" :is-read="props.messageData.isRead" />
        <P_13_C_4 :date="props.messageData.date" />
      </div>
    </div>
  </div>
</template>
<script lang="ts" setup>
import P_13_C_3 from '../P_13_C_3/P_13_C_3.vue';
import P_13_C_4 from '../P_13_C_4/P_13_C_4.vue';
import P_13_C_5 from '../P_13_C_5/P_13_C_5.vue';
import P_13_C_6 from '../P_13_C_6/P_13_C_6.vue';
import { IProps, IEmits } from './P_13_C_2_inside_Obj';
import { useControl } from './P_13_C_2_control';
import { useComponentStyles } from './P_13_C_2_inside_UI';
// FID_P13_C2_001: messageData
const props = defineProps<IProps>();
const emit = defineEmits<IEmits>();
// FID_P13_C2_002: handleClick
const { handleClick } = useControl(props, emit);
// FID_P13_C2_003: componentStyle
const { componentStyle } = useComponentStyles();
</script>
<style scoped>
.message-box {
  transition: box-shadow 0.3s ease-in-out, background-color 0.3s ease;
  cursor: pointer;
}
.message-box:hover {
  box-shadow: 0 6px 12px rgba(0, 0, 0, 0.1);
}
.is-unread {
  background-color: rgba(255, 255, 255, 0.1) !important;
}
.message-content {
  display: flex;
  align-items: center;
  width: 100%;
  height: 100%;
  padding: 16px;
  box-sizing: border-box;
}
.message-icon {
  margin-right: 16px;
  flex-shrink: 0;
}
.message-details {
  display: flex;
  flex-direction: column;
  justify-content: center;
  flex-grow: 1;
  overflow: hidden;
  text-align: left;
}
</style>