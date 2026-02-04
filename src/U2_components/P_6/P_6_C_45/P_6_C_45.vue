<template>
  <div :style="containerStyle" @click="handleClick">
    <img 
      :src="iconPath" 
      alt="表情icon" 
      style="width: 100%; height: 100%; object-fit: contain;"
    >
  </div>
</template>
<script lang="ts" setup>
import { computed } from 'vue';
import { IProps, IEmits } from './P_6_C_45_inside_Obj';
import { useComponentStyles } from './P_6_C_45_inside_UI';
import { useControl } from './P_6_C_45_control';
const props = defineProps<IProps>();
const emit = defineEmits<IEmits>();
const { containerStyle } = useComponentStyles(props);
const { handleClick } = useControl(props, emit);
// Computed property to determine which image to show
const iconPath = computed(() => {
  return props.emojiData?.url || '/static/images/P_6/P_6_E_42.png';
});
</script>