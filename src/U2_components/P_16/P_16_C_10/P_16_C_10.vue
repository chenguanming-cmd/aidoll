<template>
  <button 
    :style="[componentStyle, buttonCustomStyle]" 
    :class="buttonClasses"
    :disabled="isDisabled"
    @click="handleClick"
  >
    <span v-show="props.loading">Loading...</span>
    <span v-show="!props.loading"><slot>Buy it</slot></span>
  </button>
</template>
<script lang="ts" setup>
import { IProps, IEmits } from './P_16_C_10_inside_Obj';
import { useControl } from './P_16_C_10_control';
import { useComponentStyles } from './P_16_C_10_inside_UI';
import { useButton } from './P_16_C_10_inside_utils';
const props = defineProps<IProps>();
const emit = defineEmits<IEmits>();
const { componentStyle } = useComponentStyles();
const { buttonClasses, buttonCustomStyle, isDisabled } = useButton(props);
const { handleClick } = useControl(props, emit);
</script>
