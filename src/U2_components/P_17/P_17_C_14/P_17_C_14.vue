<template>
  <button :style="componentStyle" :disabled="props.disabled" @click="handleClick">
    Buy it
  </button>
</template>
<script lang="ts" setup>
import { IProps } from './P_17_C_14_inside_Obj';
import { useControl } from './P_17_C_14_control';
import { useComponentStyles } from './P_17_C_14_inside_UI';
// [FID_P17_C14_001]
const props = defineProps<IProps>();
const emit = defineEmits(['click']);
const { handleClick } = useControl(props, emit);
const { componentStyle } = useComponentStyles(props);
</script>