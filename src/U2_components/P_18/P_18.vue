<template>
  <div v-if="props.visible" class="page-container">
    <div class="popup-panel">
      <h2 class="title">Order issues</h2>
      <P_18_C_1 v-model:value="store.formData.orderId" />
      <P_18_C_2 v-model:value="store.formData.issueDescription" />
      <P_18_C_3 v-model:value="store.formData.email" />
      <P_18_C_4 v-model:value="store.formData.phone" />
      <P_18_C_5 v-model:value="store.formData.remarks" />
      <P_18_C_6 :message="store.validationError" />
      <P_18_C_7 
        :is-loading="store.isSubmitting" 
        @submit="handleSubmit" 
      />
      <P_18_C_8 @click="handleClose" />
    </div>
  </div>
</template>
<script lang="ts" setup>
import { watch } from 'vue';
// [修改处] 使用 @/ 指向 src 根目录，解决相对路径引用错误
import { useS18_1Store } from '@/U4_stores/S_101/S_18_1'; 
// --- Component Imports ---
// 假设这些组件都位于 src/U2_components/P_18/ 目录下的子文件夹中
import P_18_C_1 from './P_18_C_1/P_18_C_1.vue';
import P_18_C_2 from './P_18_C_2/P_18_C_2.vue';
import P_18_C_3 from './P_18_C_3/P_18_C_3.vue';
import P_18_C_4 from './P_18_C_4/P_18_C_4.vue';
import P_18_C_5 from './P_18_C_5/P_18_C_5.vue';
import P_18_C_6 from './P_18_C_6/P_18_C_6.vue';
import P_18_C_7 from './P_18_C_7/P_18_C_7.vue';
import P_18_C_8 from './P_18_C_8/P_18_C_8.vue';
// --- Props & Emits ---
const props = defineProps<{
  visible: boolean;
  initialOrderId?: string;
}>();
const emit = defineEmits(['close']);
// --- Store Initialization ---
const store = useS18_1Store();
// --- Watchers ---
// 当弹窗打开时，重置 Store 状态并填充初始订单号
watch(() => props.visible, (isVisible) => {
  if (isVisible) {
    store.resetForm(props.initialOrderId);
  }
});
// --- Event Handlers ---
const handleSubmit = async () => {
  // 调用 Store Action 进行校验和提交
  const success = await store.validateAndSubmit();
  if (success) {
    alert('Submission successful!');
    handleClose();
  }
};
const handleClose = () => {
  emit('close');
};
</script>
<style scoped>
.page-container {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0,0,0,0.5);
  z-index: 100;
  display: flex;
  justify-content: center;
  align-items: center;
}
.popup-panel {
  position: relative;
  width: 390px;
  height: 531px;
  border-radius: 15px;
  background-color: rgba(18,17,21,1);
  box-shadow: 0px 0px 20px 0px rgba(255,255,255,1);
  z-index: 50;
}
.title {
  position: absolute;
  left: 0;
  right: 0;
  top: 20px;
  color: white;
  font-size: 24px;
  text-align: center;
  font-family: PingFangSC-regular, sans-serif;
  z-index: 51;
  margin: 0;
  padding: 0;
}
</style>