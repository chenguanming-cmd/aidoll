<template>
  <div :style="componentStyle">
    <div v-if="props.isLoading" class="skeleton-container"></div>
    <div v-else-if="props.messageDetails" class="message-details-container">
      <header class="message-header">
        <P_14_C_4 :message-type="props.messageDetails.type" />
        <P_14_C_5 :message-type="props.messageDetails.type" />
        <div class="title-date-wrapper">
          <P_14_C_2 :title="props.messageDetails.title" />
          <P_14_C_3 :date="props.messageDetails.date" />
        </div>
      </header>
      <main class="message-content">
        <P_14_C_6 :content="props.messageDetails.content" />
      </main>
      <footer v-if="props.messageDetails.navigationLink" class="message-footer">
        <P_14_C_7 
          label="Confirm" 
          :destination="props.messageDetails.navigationLink" 
        />
      </footer>
    </div>
  </div>
</template>
<script lang="ts" setup>
import P_14_C_2 from '../P_14_C_2/P_14_C_2.vue';
import P_14_C_3 from '../P_14_C_3/P_14_C_3.vue';
import P_14_C_4 from '../P_14_C_4/P_14_C_4.vue';
import P_14_C_5 from '../P_14_C_5/P_14_C_5.vue';
import P_14_C_6 from '../P_14_C_6/P_14_C_6.vue';
import P_14_C_7 from '../P_14_C_7/P_14_C_7.vue';
import { IProps } from './P_14_C_1_inside_Obj';
import { useComponentStyles } from './P_14_C_1_inside_UI';
const props = defineProps<IProps>();
// FID_P14_C1_003
const { componentStyle } = useComponentStyles(props);
</script>
<style scoped>
.message-details-container {
  display: flex;
  flex-direction: column;
  height: 100%;
  padding: 20px;
  box-sizing: border-box;
  color: white;
}
.message-header {
  display: flex;
  align-items: center;
  border-bottom: 1px solid rgba(255, 255, 255, 0.2);
  padding-bottom: 30px;
  margin-bottom: 15px;
  flex-shrink: 0;
  text-align: left;
}
.title-date-wrapper {
  margin-left: 15px;
  flex-grow: 1;
  text-align: right;
}
.message-content {
  flex-grow: 1;
  overflow-y: auto;
  color: rgba(255,255,255,0.8);
  text-align: left;
}
.message-footer {
  margin-top: auto;
  padding-top: 20px;
  text-align: center;
  flex-shrink: 0;
}
.skeleton-container {
  width: 100%;
  height: 100%;
  background-color: rgba(255, 255, 255, 0.1);
  border-radius: 10px;
}
</style>