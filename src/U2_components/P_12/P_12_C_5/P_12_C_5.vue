<template>
  <div class="scroll-container" :style="containerStyle">
    <P_12_C_6 
      title="System Avatar" 
      :items="systemAvatars" 
      @select="handleSelect"
    />
    <P_12_C_7 
      title="Mysterious achievement avatar" 
      :items="rewardAvatars" 
      @select="handleSelect"
      @showInfo="handleShowInfo"
    />
    <P_12_C_8 
      title="Avatar shop" 
      :items="storeAvatars" 
      @select="handleSelect"
      @purchase="handlePurchase"
    />
  </div>
</template>
<script lang="ts" setup>
import { IProps, IAvatarItem } from './P_12_C_5_inside_Obj';
import { useAvatarGroups } from './P_12_C_5_inside_utils';
import P_12_C_6 from '../P_12_C_6/P_12_C_6.vue';
import P_12_C_7 from '../P_12_C_7/P_12_C_7.vue';
import P_12_C_8 from '../P_12_C_8/P_12_C_8.vue';
import { useComponentStyles } from './P_12_C_5_inside_UI';
const props = defineProps<IProps>();
// 修复：注册 'show-info' 事件，用于传递解锁条件文本
const emit = defineEmits(['select-avatar', 'purchase-avatar', 'show-info']);
const { systemAvatars, rewardAvatars, storeAvatars } = useAvatarGroups(props);
const { containerStyle } = useComponentStyles();
// 统一选中处理
const handleSelect = (avatar: IAvatarItem) => {
  emit('select-avatar', avatar);
};
// 统一购买处理
const handlePurchase = (avatar: IAvatarItem) => {
  emit('purchase-avatar', avatar);
};
// 修复：处理解锁提示信息
const handleShowInfo = (info: { unlockCondition: string }) => {
  emit('show-info', info);
};
</script>
<style scoped>
.scroll-container {
  scrollbar-width: none;
  -ms-overflow-style: none;
}
.scroll-container::-webkit-scrollbar {
  display: none;
}
</style>