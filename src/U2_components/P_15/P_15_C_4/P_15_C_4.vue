<template>
  <img 
    v-if="imageSource"
    :src="imageSource" 
    :alt="props.unit"
    :style="componentStyle"
  />
</template>
<script lang="ts" setup>
import { IProps } from './P_15_C_4_inside_Obj';
import { useControl } from './P_15_C_4_control';
import { useComponentStyles } from './P_15_C_4_inside_UI';
const props = defineProps<IProps>();
const { imageSource } = useControl(props);
const { componentStyle } = useComponentStyles(props);
</script>