<template>
  <div :style="componentStyle" @click="handleClick">
    <template v-if="contentComponents.image && contentComponents.label">
      <component 
        :is="contentComponents.image" 
        :src="props.itemData.imageUrl || ''" 
      />
      <component 
        :is="contentComponents.label" 
        :rarity="Number(props.itemData.level) || 0" 
        :name="props.itemData.name || ''"
      />
    </template>
  </div>
</template>
<script lang="ts" setup>
import type { IProps } from './P_10_C_10_inside_Obj';
import { useControl } from './P_10_C_10_control';
import { useComponentStyles } from './P_10_C_10_inside_UI';
import { useCardContent } from './P_10_C_10_inside_utils';
const props = defineProps<IProps>();
const emit = defineEmits(['click']);
const { handleClick } = useControl(props, emit);
// Pass shadow prop to styles
const { cardStyle: componentStyle } = useComponentStyles(props); 
const { contentComponents } = useCardContent(props);
</script>