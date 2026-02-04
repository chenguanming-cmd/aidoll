<template>
  <div :style="groupContainerStyle">
    <div :style="titleStyle">{{ props.title }}</div>
    <div :style="itemsContainerStyle">
      <P_12_C_10 
        v-for="(item, index) in props.items" 
        :key="index" 
        :itemData="item" 
        @select="(payload) => emit('select', payload)" 
        @showInfo="(payload) => emit('showInfo', payload)"
      />
    </div>
  </div>
</template>
<script lang="ts" setup>
import P_12_C_10 from '../P_12_C_10/P_12_C_10.vue';
import { useElementStyles } from './P_12_C_7_inside_UI';
// Define props for title and items
const props = defineProps<{
  title: string;
  items: any[];
}>();
// 修复：注册 'showInfo' 事件，允许组件向外发送解锁提示请求
const emit = defineEmits(['select', 'showInfo']);
const { groupContainerStyle, titleStyle, itemsContainerStyle } = useElementStyles();
</script>