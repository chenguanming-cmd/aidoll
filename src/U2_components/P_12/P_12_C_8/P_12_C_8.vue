<template>
  <div :style="groupContainerStyle">
    <div :style="titleStyle">{{ props.title }}</div>
    <div :style="itemsContainerStyle">
      <P_12_C_11 
        v-for="(item, index) in props.items" 
        :key="index" 
        :itemData="item" 
        @select="(payload) => emit('select', payload)"
        @purchase="(payload) => emit('purchase', payload)"
      />
    </div>
  </div>
</template>
<script lang="ts" setup>
import P_12_C_11 from '../P_12_C_11/P_12_C_11.vue';
import { IProps } from './P_12_C_8_inside_Obj';
import { useControl } from './P_12_C_8_control';
import { useElementStyles } from './P_12_C_8_inside_UI';
const props = defineProps<IProps>();
// 修复：注册 'purchase' 事件
const emit = defineEmits(['select', 'purchase']);
useControl(props, emit);
const { groupContainerStyle, titleStyle, itemsContainerStyle } = useElementStyles();
</script>