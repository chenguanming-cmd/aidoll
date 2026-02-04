<template>
  <div 
    :style="componentStyle" 
    @click="handleClick"
  >
    <img 
      v-if="props.itemData && props.itemData.iconUrl"
      :src="props.itemData.iconUrl" 
      :alt="props.itemData.id" 
      style="width: 100%; height: 100%; object-fit: cover; display: block;"
    >
  </div>
</template>
<script lang="ts" setup>
import { IProps, IEmits } from './P_11_C_2_inside_Obj';
import { useControl } from './P_11_C_2_control';
import { useComponentStyles } from './P_11_C_2_inside_UI';
const props = defineProps<IProps>();
const emit = defineEmits<IEmits>();
const { handleClick } = useControl(props, emit);
const { componentStyle } = useComponentStyles(props);
</script>