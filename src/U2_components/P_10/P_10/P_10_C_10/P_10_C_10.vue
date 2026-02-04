<template>
  <div :style="componentStyle" @click="handleClick">
    <template v-if="contentComponents.image && contentComponents.label">
      <component :is="contentComponents.image" :itemData="props.itemData" />
      <component :is="contentComponents.label" :rarity="props.itemData.level" />
    </template>
  </div>
</template>
<script lang="ts" setup>
import { IProps } from './P_10_C_10_inside_Obj';
import { useControl } from './P_10_C_10_control';
import { useComponentStyles } from './P_10_C_10_inside_UI'; 
import { useCardContent } from './P_10_C_10_inside_utils';
const props = defineProps<IProps>();
const emit = defineEmits(['click']);
const { handleClick } = useControl(props, emit);
const { cardStyle: componentStyle } = useComponentStyles(props); 
const { contentComponents } = useCardContent(props);
</script>