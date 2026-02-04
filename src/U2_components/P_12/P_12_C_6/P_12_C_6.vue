<template>
  <div :style="cardStyle">
    <h3 :style="titleStyle">{{ props.title }}</h3>
    <div :style="contentContainerStyle">
      <div v-if="props.items && props.items.length > 0" :style="gridStyle">
        <P_12_C_9 
          v-for="item in props.items" 
          :key="item.id" 
          :itemData="item" 
          @select="(payload) => emit('select', payload)"
        />
      </div>
      <div v-else :style="gridStyle">
        <P_12_C_9 
          v-for="item in defaultSystemAvatars" 
          :key="item.id" 
          :itemData="item" 
          @select="(payload) => emit('select', payload)"
        />
      </div>
    </div>
  </div>
</template>
<script lang="ts" setup>
import { IProps } from './P_12_C_6_inside_Obj';
import { useComponentStyles } from './P_12_C_6_inside_UI';
import P_12_C_9 from '../P_12_C_9/P_12_C_9.vue';
import { defaultSystemAvatars } from './P_12_C_6_U6_assets';
const props = defineProps<IProps>();
// 定义 emit，允许向上抛出 select 事件
const emit = defineEmits(['select']);
const { cardStyle, titleStyle, contentContainerStyle, gridStyle } = useComponentStyles();
</script>